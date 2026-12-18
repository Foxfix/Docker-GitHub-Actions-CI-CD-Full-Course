/**
 * Extend Express Request type to include user property
 * This is set by the auth middleware after JWT verification
 */
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        email: string;
      };
    }
  }
}

export {};
