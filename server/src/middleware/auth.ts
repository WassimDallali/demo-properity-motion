import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthRequest } from '../types/index.js';
import { getEnvConfig } from '../utils/envValidator.js';

// Lazy-load JWT secret to ensure dotenv.config() has run
const getJwtSecret = () => getEnvConfig().JWT_SECRET;

interface JwtError extends Error {
  name: 'TokenExpiredError' | 'JsonWebTokenError' | 'NotBeforeError';
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret()) as { userId: number };
    req.userId = decoded.userId;
    next();
  } catch (error: unknown) {
    // Check if token is expired
    if (error instanceof Error && (error as JwtError).name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired', code: 'TOKEN_EXPIRED' });
    }
    // Check if token is invalid
    if (error instanceof Error && (error as JwtError).name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid token', code: 'INVALID_TOKEN' });
    }
    return res.status(401).json({ message: 'Authentication failed' });
  }
};

