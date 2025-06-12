import mongoose, { Schema, Document } from 'mongoose';
import { env } from '$env/dynamic/private';

// Connect to MongoDB
mongoose.connect(env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err: Error) => console.error('MongoDB connection error:', err));

// Enum types for better type safety
export enum RevenueRange {
  RANGE_150K_500K = '150k-500k',
  RANGE_500K_1M = '500k-1m',
  RANGE_1M_5M = '1m-5m',
  RANGE_5M_10M = '5m-10m',
  RANGE_10M_PLUS = '10m+'
}

export enum FundingType {
  CREDIT_CARDS = 'credit-cards',
  LINE_OF_CREDIT = 'line-of-credit',
  EQUIPMENT = 'equipment',
  WORKING_CAPITAL = 'working-capital',
  GROWTH_CAPITAL = 'growth-capital',
  NOT_SURE = 'not-sure'
}

export enum CreditScore {
  EXCELLENT = 'excellent',
  VERY_GOOD = 'very-good',
  GOOD = 'good',
  FAIR = 'fair',
  POOR = 'poor'
}

export enum NegativeMarks {
  NONE = 'none',
  COLLECTIONS = 'collections',
  BANKRUPTCY = 'bankruptcy',
  REPOSSESSION = 'repossession',
  FORECLOSURE = 'foreclosure',
  LATE_PAYMENTS = 'late-payments',
  MULTIPLE = 'multiple'
}

export enum CreditLimits {
  UNDER_10K = 'under-10k',
  RANGE_10K_25K = '10k-25k',
  RANGE_25K_50K = '25k-50k',
  RANGE_50K_100K = '50k-100k',
  RANGE_100K_250K = '100k-250k',
  OVER_250K = 'over-250k'
}

export enum CreditUtilization {
  RANGE_0_5 = '0-5',
  RANGE_5_25 = '5-25',
  RANGE_25_49 = '25-49',
  RANGE_50_74 = '50-74',
  RANGE_75_100 = '75-100'
}

export enum SubmissionStatus {
  PENDING = 'pending',
  REVIEWING = 'reviewing',
  CONTACTED = 'contacted',
  QUALIFIED = 'qualified',
  DISQUALIFIED = 'disqualified',
  CLOSED = 'closed'
}

// Interface for the Submission document
export interface ISubmission extends Document {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;

  // Company Information  
  company: string;
  revenue?: RevenueRange;
  fundingType?: FundingType;
  message?: string;

  // Credit Information
  creditScore?: CreditScore;
  negativeMarks?: NegativeMarks;
  creditLimits?: CreditLimits;
  creditUtilization?: CreditUtilization;

  // Metadata
  status: SubmissionStatus;
  submittedAt: Date;
  updatedAt: Date;
  ipAddress?: string;
  userAgent?: string;
  source?: string;

  // Internal tracking
  assignedTo?: string;
  notes?: string[];
  followUpDate?: Date;
  estimatedFundingAmount?: number;
}

// Create the schema
const submissionSchema = new Schema<ISubmission>({
  // Personal Information - Required
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9-]{2,}$/, 'Please enter a valid email'],
    maxlength: [100, 'Email cannot exceed 100 characters']
  },
  phone: {
    type: String,
    trim: true,
    maxlength: [20, 'Phone number cannot exceed 20 characters']
  },

  // Company Information - Required
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    maxlength: [100, 'Company name cannot exceed 100 characters']
  },
  revenue: {
    type: String,
    enum: Object.values(RevenueRange),
    required: false
  },
  fundingType: {
    type: String,
    enum: Object.values(FundingType),
    required: false
  },
  message: {
    type: String,
    trim: true,
    maxlength: [1000, 'Message cannot exceed 1000 characters']
  },

  // Credit Information
  creditScore: {
    type: String,
    enum: Object.values(CreditScore),
    required: false
  },
  negativeMarks: {
    type: String,
    enum: Object.values(NegativeMarks),
    required: false
  },
  creditLimits: {
    type: String,
    enum: Object.values(CreditLimits),
    required: false
  },
  creditUtilization: {
    type: String,
    enum: Object.values(CreditUtilization),
    required: false
  },

  // Metadata
  status: {
    type: String,
    enum: Object.values(SubmissionStatus),
    default: SubmissionStatus.PENDING,
    required: true
  },
  submittedAt: {
    type: Date,
    default: Date.now,
    required: true
  },
  updatedAt: {
    type: Date,
    default: Date.now,
    required: true
  },
  ipAddress: {
    type: String,
    maxlength: [45, 'IP address invalid'] // IPv6 max length
  },
  userAgent: {
    type: String,
    maxlength: [500, 'User agent string too long']
  },
  source: {
    type: String,
    maxlength: [50, 'Source cannot exceed 50 characters'],
    default: 'website'
  },

  // Internal tracking
  assignedTo: {
    type: String,
    maxlength: [100, 'Assigned to field cannot exceed 100 characters']
  },
  notes: [{
    type: String,
    maxlength: [500, 'Each note cannot exceed 500 characters']
  }],
  followUpDate: {
    type: Date
  },
  estimatedFundingAmount: {
    type: Number,
    min: [0, 'Funding amount cannot be negative'],
    max: [100000000, 'Funding amount too large'] // $100M max
  }
}, {
  timestamps: true, // Automatically manages createdAt and updatedAt
  collection: 'submissions'
});

// Indexes for better query performance
submissionSchema.index({ email: 1 });
submissionSchema.index({ company: 1 });
submissionSchema.index({ status: 1 });
submissionSchema.index({ submittedAt: -1 });
submissionSchema.index({ assignedTo: 1 });

// Compound indexes
submissionSchema.index({ status: 1, submittedAt: -1 });
submissionSchema.index({ email: 1, company: 1 });

// Pre-save middleware to update the updatedAt field
submissionSchema.pre('save', function(this: ISubmission, next: () => void) {
  this.updatedAt = new Date();
  next();
});

// Virtual for full name
submissionSchema.virtual('fullName').get(function(this: ISubmission) {
  return `${this.firstName} ${this.lastName}`;
});

// Method to get credit score display text
submissionSchema.methods.getCreditScoreDisplay = function(this: ISubmission): string {
  const creditScoreLabels = {
    [CreditScore.EXCELLENT]: 'Excellent (750+)',
    [CreditScore.VERY_GOOD]: 'Very Good (700-749)',
    [CreditScore.GOOD]: 'Good (650-699)',
    [CreditScore.FAIR]: 'Fair (600-649)',
    [CreditScore.POOR]: 'Poor (Below 600)'
  };
  return this.creditScore ? creditScoreLabels[this.creditScore as CreditScore] : 'Not provided';
};

// Method to get revenue display text
submissionSchema.methods.getRevenueDisplay = function(this: ISubmission): string {
  const revenueLabels = {
    [RevenueRange.RANGE_150K_500K]: '$150K - $500K',
    [RevenueRange.RANGE_500K_1M]: '$500K - $1M',
    [RevenueRange.RANGE_1M_5M]: '$1M - $5M',
    [RevenueRange.RANGE_5M_10M]: '$5M - $10M',
    [RevenueRange.RANGE_10M_PLUS]: '$10M+'
  };
  return this.revenue ? revenueLabels[this.revenue as RevenueRange] : 'Not provided';
};

// Method to get negative marks display text
submissionSchema.methods.getNegativeMarksDisplay = function(this: ISubmission): string {
  const negativeMarksLabels: Record<NegativeMarks, string> = {
    [NegativeMarks.NONE]: 'No negative marks',
    [NegativeMarks.COLLECTIONS]: 'Collections',
    [NegativeMarks.BANKRUPTCY]: 'Bankruptcy',
    [NegativeMarks.REPOSSESSION]: 'Repossession',
    [NegativeMarks.FORECLOSURE]: 'Foreclosure',
    [NegativeMarks.LATE_PAYMENTS]: 'Late Payments',
    [NegativeMarks.MULTIPLE]: 'Multiple issues'
  };
  return this.negativeMarks ? negativeMarksLabels[this.negativeMarks as NegativeMarks] : 'Not provided';
};

// Method to get credit limits display text
submissionSchema.methods.getCreditLimitsDisplay = function(this: ISubmission): string {
  const creditLimitsLabels = {
    [CreditLimits.UNDER_10K]: 'Under $10,000',
    [CreditLimits.RANGE_10K_25K]: '$10,000 - $25,000',
    [CreditLimits.RANGE_25K_50K]: '$25,000 - $50,000',
    [CreditLimits.RANGE_50K_100K]: '$50,000 - $100,000',
    [CreditLimits.RANGE_100K_250K]: '$100,000 - $250,000',
    [CreditLimits.OVER_250K]: 'Over $250,000'
  };
  return this.creditLimits ? creditLimitsLabels[this.creditLimits as CreditLimits] : 'Not provided';
};

// Method to get credit utilization display text
submissionSchema.methods.getCreditUtilizationDisplay = function(this: ISubmission): string {
  const creditUtilizationLabels = {
    [CreditUtilization.RANGE_0_5]: '0% - 5%',
    [CreditUtilization.RANGE_5_25]: '5% - 25%',
    [CreditUtilization.RANGE_25_49]: '25% - 49%',
    [CreditUtilization.RANGE_50_74]: '50% - 74%',
    [CreditUtilization.RANGE_75_100]: '75% - 100%'
  };
  return this.creditUtilization ? creditUtilizationLabels[this.creditUtilization as CreditUtilization] : 'Not provided';
};

// Static method to find submissions by status
submissionSchema.statics.findByStatus = function(status: SubmissionStatus) {
  return this.find({ status }).sort({ submittedAt: -1 });
};

// Static method to find recent submissions
submissionSchema.statics.findRecent = function(days: number = 7) {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  return this.find({ submittedAt: { $gte: cutoffDate } }).sort({ submittedAt: -1 });
};

// User Schema for Authentication
export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  AGENT = 'agent'
}

export interface IUser extends Document {
  username: string;
  email: string;
  password: string; // This will be hashed
  role: UserRole;
  isActive: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters'],
    maxlength: [30, 'Username cannot exceed 30 characters'],
    match: [/^[a-zA-Z0-9_-]+$/, 'Username can only contain letters, numbers, underscores and hyphens']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9-]{2,}$/, 'Please enter a valid email'],
    maxlength: [100, 'Email cannot exceed 100 characters']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  role: {
    type: String,
    enum: Object.values(UserRole),
    default: UserRole.AGENT,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true,
    required: true
  },
  lastLoginAt: {
    type: Date
  }
}, {
  timestamps: true,
  collection: 'users'
});

// Indexes for user schema
userSchema.index({ username: 1 }, { unique: true });
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ role: 1 });
userSchema.index({ isActive: 1 });

// Session Schema for tracking user sessions and page visits
export interface IPageVisit {
  path: string;
  timestamp: Date;
  userAgent?: string;
  referrer?: string;
}

export interface ISession extends Document {
  sessionId: string;
  userId?: mongoose.Types.ObjectId;
  isAuthenticated: boolean;
  userAgent?: string;
  ipAddress?: string;
  
  // Page tracking
  pageVisits: IPageVisit[];
  currentPage?: string;
  entryPage?: string;
  
  // Session metadata
  createdAt: Date;
  lastAccessedAt: Date;
  expiresAt: Date;
}

const pageVisitSchema = new Schema<IPageVisit>({
  path: {
    type: String,
    required: true,
    maxlength: [500, 'Path too long']
  },
  timestamp: {
    type: Date,
    default: Date.now,
    required: true
  },
  userAgent: {
    type: String,
    maxlength: [500, 'User agent string too long']
  },
  referrer: {
    type: String,
    maxlength: [500, 'Referrer too long']
  }
}, { _id: false });

const sessionSchema = new Schema<ISession>({
  sessionId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  isAuthenticated: {
    type: Boolean,
    default: false,
    required: true,
    index: true
  },
  userAgent: {
    type: String,
    maxlength: [500, 'User agent string too long']
  },
  ipAddress: {
    type: String,
    maxlength: [45, 'IP address invalid'] // IPv6 max length
  },
  
  // Page tracking
  pageVisits: [pageVisitSchema],
  currentPage: {
    type: String,
    maxlength: [500, 'Page path too long']
  },
  entryPage: {
    type: String,
    maxlength: [500, 'Entry page path too long']
  },
  
  // Session metadata
  createdAt: {
    type: Date,
    default: Date.now,
    required: true
  },
  lastAccessedAt: {
    type: Date,
    default: Date.now,
    required: true,
    index: true
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expireAfterSeconds: 0 } // MongoDB TTL index
  }
}, {
  collection: 'sessions'
});

// Additional indexes for session schema
sessionSchema.index({ expiresAt: 1 }); // TTL index for automatic cleanup
sessionSchema.index({ userId: 1, isAuthenticated: 1 });
sessionSchema.index({ lastAccessedAt: -1 });
sessionSchema.index({ 'pageVisits.timestamp': -1 });

// Pre-save middleware to update lastAccessedAt
sessionSchema.pre('save', function(this: ISession, next: () => void) {
  this.lastAccessedAt = new Date();
  next();
});

// Method to add page visit
sessionSchema.methods.addPageVisit = function(this: ISession, path: string, userAgent?: string, referrer?: string) {
  const visit: IPageVisit = {
    path,
    timestamp: new Date(),
    userAgent,
    referrer
  };
  
  this.pageVisits.push(visit);
  this.currentPage = path;
  
  // Set entry page if this is the first visit
  if (!this.entryPage) {
    this.entryPage = path;
  }
  
  // Keep only last 100 visits to prevent document size issues
  if (this.pageVisits.length > 100) {
    this.pageVisits = this.pageVisits.slice(-100);
  }
};

// Method to extend session expiry
sessionSchema.methods.extendSession = function(this: ISession, hours: number = 24) {
  const now = new Date();
  this.expiresAt = new Date(now.getTime() + (hours * 60 * 60 * 1000));
  this.lastAccessedAt = now;
};

// Static method to clean expired sessions
sessionSchema.statics.cleanExpiredSessions = function() {
  return this.deleteMany({ expiresAt: { $lt: new Date() } });
};

// Static method to get session with user data
sessionSchema.statics.findWithUser = function(sessionId: string) {
  return this.findOne({ sessionId }).populate('userId');
};

// Create and export the models
export const Submission = mongoose.models.Submission || mongoose.model<ISubmission>('Submission', submissionSchema);
export const User = mongoose.models.User || mongoose.model<IUser>('User', userSchema);
export const Session = mongoose.models.Session || mongoose.model<ISession>('Session', sessionSchema);

// Type exports for use in other files
export type SubmissionType = ISubmission;
export type UserType = IUser;
export type SessionType = ISession;
