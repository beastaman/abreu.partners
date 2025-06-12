import bcrypt from 'bcryptjs';
import { User, Session, UserRole, type UserType, type SessionType } from './models';
import { nanoid } from 'nanoid';

// Password hashing utilities
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}

// User creation and management
export async function createUser(
  username: string, 
  email: string, 
  password: string, 
  role: UserRole = UserRole.AGENT
): Promise<UserType> {
  // Check if user already exists
  const existingUser = await User.findOne({
    $or: [{ username }, { email }]
  });

  if (existingUser) {
    throw new Error(existingUser.username === username ? 'Username already exists' : 'Email already exists');
  }

  // Hash password
  const hashedPassword = await hashPassword(password);

  // Create user
  const user = new User({
    username,
    email,
    password: hashedPassword,
    role,
    isActive: true
  });

  await user.save();
  return user;
}

// Login validation
export async function validateLogin(usernameOrEmail: string, password: string): Promise<UserType | null> {
  // Find user by username or email
  const user = await User.findOne({
    $or: [
      { username: usernameOrEmail },
      { email: usernameOrEmail }
    ],
    isActive: true
  });

  if (!user) {
    return null;
  }

  // Verify password
  const isValidPassword = await verifyPassword(password, user.password);
  
  if (!isValidPassword) {
    return null;
  }

  // Update last login time
  user.lastLoginAt = new Date();
  await user.save();

  return user;
}

// Session management
export async function createAuthenticatedSession(
  userId: string,
  userAgent?: string,
  ipAddress?: string,
  currentPath?: string
): Promise<SessionType> {
  const sessionId = nanoid(32);
  const expiresAt = new Date();
  expiresAt.setTime(expiresAt.getTime() + (7 * 24 * 60 * 60 * 1000)); // 7 days

  const session = new Session({
    sessionId,
    userId,
    isAuthenticated: true,
    userAgent,
    ipAddress,
    expiresAt,
    pageVisits: [],
    entryPage: currentPath,
    currentPage: currentPath
  });

  // Add initial page visit if provided
  if (currentPath) {
    session.addPageVisit(currentPath, userAgent);
  }

  await session.save();
  return session;
}

export async function invalidateSession(sessionId: string): Promise<boolean> {
  try {
    const result = await Session.deleteOne({ sessionId });
    return result.deletedCount > 0;
  } catch (error) {
    console.error('Error invalidating session:', error);
    return false;
  }
}

export async function invalidateAllUserSessions(userId: string): Promise<number> {
  try {
    const result = await Session.deleteMany({ userId, isAuthenticated: true });
    return result.deletedCount;
  } catch (error) {
    console.error('Error invalidating user sessions:', error);
    return 0;
  }
}

// Role-based access control
export function hasPermission(user: UserType | null, requiredRole: UserRole): boolean {
  if (!user || !user.isActive) {
    return false;
  }

  const roleHierarchy = {
    [UserRole.AGENT]: 1,
    [UserRole.MANAGER]: 2,
    [UserRole.ADMIN]: 3
  };

  const userLevel = roleHierarchy[user.role];
  const requiredLevel = roleHierarchy[requiredRole];

  return userLevel >= requiredLevel;
}

export function requireAuth(user: UserType | null): boolean {
  return !!user && user.isActive;
}

export function requireRole(user: UserType | null, role: UserRole): boolean {
  return requireAuth(user) && hasPermission(user, role);
}

// Admin-specific functions
export function requireAdmin(user: UserType | null): boolean {
  return requireRole(user, UserRole.ADMIN);
}

export function requireManagerOrAdmin(user: UserType | null): boolean {
  return requireRole(user, UserRole.MANAGER);
}

// Create default admin user (for initial setup)
export async function createDefaultAdmin(): Promise<UserType | null> {
  try {
    // Check if any admin users exist
    const adminExists = await User.findOne({ role: UserRole.ADMIN });
    
    if (adminExists) {
      return null; // Admin already exists
    }

    // Create default admin
    const defaultAdmin = await createUser(
      'carlos',
      'carlos@abreu.partners',
      'pass', // You should change this in production
      UserRole.ADMIN
    );

    console.log('Default admin user created:', defaultAdmin.username);
    return defaultAdmin;
  } catch (error) {
    console.error('Error creating default admin:', error);
    return null;
  }
}

// Utility to get user analytics
export async function getUserAnalytics(userId: string, days: number = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const sessions = await Session.find({
    userId,
    createdAt: { $gte: startDate }
  }).sort({ createdAt: -1 });

  const totalSessions = sessions.length;
  const totalPageViews = sessions.reduce((total, session) => total + session.pageVisits.length, 0);
  
  // Get unique pages visited
  const allPageVisits = sessions.flatMap(session => session.pageVisits);
  const uniquePages = [...new Set(allPageVisits.map(visit => visit.path))];
  
  // Get most visited pages
  const pageVisitCounts = allPageVisits.reduce((counts, visit) => {
    counts[visit.path] = (counts[visit.path] || 0) + 1;
    return counts;
  }, {} as Record<string, number>);

  const mostVisitedPages = Object.entries(pageVisitCounts)
    .sort(([,a], [,b]) => (b as number) - (a as number))
    .slice(0, 10)
    .map(([path, count]) => ({ path, count }));

  return {
    totalSessions,
    totalPageViews,
    uniquePagesCount: uniquePages.length,
    mostVisitedPages,
    avgPageViewsPerSession: totalSessions > 0 ? totalPageViews / totalSessions : 0
  };
} 