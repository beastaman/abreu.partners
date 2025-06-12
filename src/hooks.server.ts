import type { Handle, HandleServerError } from '@sveltejs/kit';
import { Session, User, type SessionType, type UserType } from '$lib/server/models';
import { createDefaultAdmin } from '$lib/server/auth';
import { dev } from '$app/environment';
import { nanoid } from 'nanoid';

// Initialize default admin user on startup
createDefaultAdmin().catch(error => {
  console.error('Failed to create default admin:', error);
});

// Cookie configuration
const COOKIE_NAME = 'carlos_cookie';
const COOKIE_OPTIONS = {
  path: '/',
  httpOnly: true,
  secure: !dev, // Only secure in production
  sameSite: 'lax' as const,
  maxAge: 60 * 60 * 24 * 7 // 7 days
};

// Helper function to generate session ID
function generateSessionId(): string {
  return nanoid(32);
}

// Helper function to get client IP
function getClientIP(request: Request): string {
  const xForwardedFor = request.headers.get('x-forwarded-for');
  const xRealIP = request.headers.get('x-real-ip');
  const cfConnectingIP = request.headers.get('cf-connecting-ip');
  
  if (cfConnectingIP) return cfConnectingIP;
  if (xRealIP) return xRealIP;
  if (xForwardedFor) {
    const ips = xForwardedFor.split(',');
    return ips[0].trim();
  }
  
  return 'unknown';
}

// Helper function to extract path without query params
function getCleanPath(url: URL): string {
  return url.pathname;
}

// Main handle function
export const handle: Handle = async ({ event, resolve }) => {
  const { request, cookies, url } = event;
  
  try {
    // Get session ID from cookie
    let sessionId = cookies.get(COOKIE_NAME);
    let session: SessionType | null = null;
    let user: UserType | null = null;

    // If no session ID, create a new session
    if (!sessionId) {
      sessionId = generateSessionId();
      
      // Create new session in database
      const expiresAt = new Date();
      expiresAt.setTime(expiresAt.getTime() + (7 * 24 * 60 * 60 * 1000)); // 7 days

      session = new Session({
        sessionId,
        isAuthenticated: false,
        userAgent: request.headers.get('user-agent'),
        ipAddress: getClientIP(request),
        expiresAt,
        pageVisits: [],
        entryPage: getCleanPath(url)
      });

      if (session) {
        await session.save();
      }
      
      // Set the cookie
      cookies.set(COOKIE_NAME, sessionId, COOKIE_OPTIONS);
    } else {
      // Find existing session
      session = await Session.findOne({ sessionId }).exec();
      
      if (!session || session.expiresAt < new Date()) {
        // Session expired or not found, create new one
        sessionId = generateSessionId();
        
        const expiresAt = new Date();
        expiresAt.setTime(expiresAt.getTime() + (7 * 24 * 60 * 60 * 1000)); // 7 days

        session = new Session({
          sessionId,
          isAuthenticated: false,
          userAgent: request.headers.get('user-agent'),
          ipAddress: getClientIP(request),
          expiresAt,
          pageVisits: [],
          entryPage: getCleanPath(url)
        });

        if (session) {
          await session.save();
        }
        cookies.set(COOKIE_NAME, sessionId, COOKIE_OPTIONS);
      } else {
        // Session exists and is valid
        if (session.userId && session.isAuthenticated) {
          // Fetch the user data from the database
          try {
            user = await User.findById(session.userId).exec();
            
            // If user not found or inactive, invalidate session
            if (!user || !user.isActive) {
              session.isAuthenticated = false;
              session.userId = undefined;
              user = null;
            }
          } catch (userError) {
            console.error('Error fetching user:', userError);
            session.isAuthenticated = false;
            session.userId = undefined;
            user = null;
          }
        }
        
        // Extend session expiry on activity (using manual method since TypeScript doesn't see custom methods)
        const now = new Date();
        session.expiresAt = new Date(now.getTime() + (7 * 24 * 60 * 60 * 1000));
        session.lastAccessedAt = now;
      }
    }

    // Track page visit
    if (session) {
      const currentPath = getCleanPath(url);
      const referrer = request.headers.get('referer');
      const userAgent = request.headers.get('user-agent');
      
      // Add page visit manually (TypeScript doesn't see custom methods)
      const visit = {
        path: currentPath,
        timestamp: new Date(),
        userAgent: userAgent || undefined,
        referrer: referrer || undefined
      };
      
      session.pageVisits.push(visit);
      session.currentPage = currentPath;
      
      // Set entry page if this is the first visit
      if (!session.entryPage) {
        session.entryPage = currentPath;
      }
      
      // Keep only last 100 visits to prevent document size issues
      if (session.pageVisits.length > 100) {
        session.pageVisits = session.pageVisits.slice(-100);
      }
      
      try {
        await session.save();
      } catch (saveError) {
        console.error('Error saving session:', saveError);
      }
    }

    // Add session and user data to locals for use in routes
    event.locals.session = session;
    event.locals.user = user;
    event.locals.isAuthenticated = !!user && !!(session?.isAuthenticated);

    // // Enhanced console logging in development
    // if (dev) {
    //   console.log(`[${new Date().toISOString()}] ${request.method} ${url.pathname}`, {
    //     sessionId: sessionId?.substring(0, 8) + '...',
    //     authenticated: event.locals.isAuthenticated,
    //     user: user?.username || 'anonymous',
    //     userAgent: request.headers.get('user-agent')?.substring(0, 50) + '...'
    //   });
    // }

  } catch (error) {
    console.error('Error in hooks.server.ts:', error);
    
    // In case of error, still set basic session info to prevent crashes
    event.locals.session = null;
    event.locals.user = null;
    event.locals.isAuthenticated = false;
  }

  // Continue with the request
  const response = await resolve(event);

  return response;
};

// Error handling
export const handleError: HandleServerError = async ({ error, event }) => {
  console.error('Server error:', error);
  
  // Log error details in development
  if (dev) {
    console.error('Error details:', {
      url: event.url.pathname,
      sessionId: event.locals.session?.sessionId?.substring(0, 8) + '...',
      user: event.locals.user?.username || 'anonymous',
      stack: error instanceof Error ? error.stack : 'No stack trace'
    });
  }

  return {
    message: 'An unexpected error occurred',
    code: error instanceof Error ? error.message : 'UNKNOWN_ERROR'
  };
};

// Periodic cleanup of expired sessions (run every hour)
if (!dev) {
  setInterval(async () => {
    try {
      const result = await Session.deleteMany({ expiresAt: { $lt: new Date() } });
      console.log(`Cleaned up ${result.deletedCount} expired sessions`);
    } catch (error) {
      console.error('Error cleaning expired sessions:', error);
    }
  }, 60 * 60 * 1000); // 1 hour
}
