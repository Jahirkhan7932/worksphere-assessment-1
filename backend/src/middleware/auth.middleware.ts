import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt';

// Define the shape of the user data we put in the token
interface UserPayload {
  userId: string;
  role: string;
  orgId: string;
}

// Extend Express Request to include our user
export interface AuthRequest extends Request {
  user?: UserPayload;
}

// 1. Authenticate Middleware (Checks if the token is valid)
export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ status: 'error', message: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = verifyAccessToken(token) as UserPayload;
    req.user = decoded;
    next(); // Token is valid, move to the next step
  } catch (error) {
    return res.status(401).json({ status: 'error', message: 'Unauthorized: Invalid or expired token' });
  }
};

// 2. Authorize Role Middleware (Checks if the user has the right role)
export const authorizeRole = (allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    // If no user is attached, or their role isn't in the allowed list, block them
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        status: 'error', 
        message: 'Forbidden: Insufficient permissions' 
      });
    }
    next(); // Role is allowed, move to the next step
  };
};