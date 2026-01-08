import express, { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createUser, getUserByEmail, getUserById } from '../models/User.js';
import { createRefreshToken, getRefreshToken, deleteRefreshToken, deleteAllUserRefreshTokens } from '../models/RefreshToken.js';
import logger from '../utils/logger.js';
import { getEnvConfig } from '../utils/envValidator.js';

const router = express.Router();

// Lazy-load JWT secrets to ensure dotenv.config() has run
const getJwtSecret = () => getEnvConfig().JWT_SECRET;
const getJwtRefreshSecret = () => getEnvConfig().JWT_REFRESH_SECRET;

// Helper function to set tokens in cookies
const setTokens = (res: Response, userId: number, refreshToken: string) => {
  // Generate access token (short-lived: 15 minutes)
  const accessToken = jwt.sign({ userId }, getJwtSecret(), { expiresIn: '15m' });

  // Set access token cookie
  res.cookie('token', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 15 * 60 * 1000, // 15 minutes
  });

  // Set refresh token cookie
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};

// Register
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { business_name, office_address, post_code, email, password } = req.body;

    if (!business_name || !office_address || !post_code || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if user already exists
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await createUser(
      business_name,
      office_address,
      post_code,
      email,
      hashedPassword
    );

    // Create refresh token and store in database
    const refreshToken = await createRefreshToken(user.id, 7);

    // Set tokens in cookies
    setTokens(res, user.id, refreshToken);

    res.status(201).json({
      user: {
        id: user.id,
        business_name: user.business_name,
        office_address: user.office_address,
        post_code: user.post_code,
        email: user.email,
      },
      message: 'User registered successfully',
    });
  } catch (error) {
    logger.error('Register error', error instanceof Error ? error : new Error(String(error)), {
      endpoint: '/register',
      email: req.body.email,
    });
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Get user by email
    const user = await getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password!);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Delete old refresh tokens for this user (optional: for security, you might want to keep multiple)
    // await deleteAllUserRefreshTokens(user.id);

    // Create refresh token and store in database
    const refreshToken = await createRefreshToken(user.id, 7);

    // Set tokens in cookies
    setTokens(res, user.id, refreshToken);

    res.json({
      user: {
        id: user.id,
        business_name: user.business_name,
        office_address: user.office_address,
        post_code: user.post_code,
        email: user.email,
      },
      message: 'Login successful',
    });
  } catch (error) {
    logger.error('Login error', error instanceof Error ? error : new Error(String(error)), {
      endpoint: '/login',
      email: req.body.email,
    });
    res.status(500).json({ message: 'Server error' });
  }
});

// Logout
router.post('/logout', async (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    
    // Delete refresh token from database if present
    if (refreshToken) {
      await deleteRefreshToken(refreshToken);
    }

    // Clear cookies
    res.clearCookie('token');
    res.clearCookie('refreshToken');
    res.json({ message: 'Logout successful' });
  } catch (error) {
    logger.error('Logout error', error instanceof Error ? error : new Error(String(error)), {
      endpoint: '/logout',
    });
    // Still clear cookies even if database operation fails
    res.clearCookie('token');
    res.clearCookie('refreshToken');
    res.json({ message: 'Logout successful' });
  }
});

// Refresh access token
router.post('/refresh', async (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({ message: 'Refresh token required' });
    }

    // Get refresh token from database
    const storedToken = await getRefreshToken(refreshToken);
    if (!storedToken) {
      res.clearCookie('token');
      res.clearCookie('refreshToken');
      return res.status(401).json({ message: 'Invalid refresh token' });
    }

    // Get user
    const user = await getUserById(storedToken.user_id);
    if (!user) {
      res.clearCookie('token');
      res.clearCookie('refreshToken');
      return res.status(404).json({ message: 'User not found' });
    }

    // Generate new access token
    const accessToken = jwt.sign({ userId: user.id }, getJwtSecret(), { expiresIn: '15m' });

    // Set new access token cookie
    res.cookie('token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000, // 15 minutes
    });

    res.json({ message: 'Token refreshed successfully' });
  } catch (error) {
    logger.error('Refresh token error', error instanceof Error ? error : new Error(String(error)), {
      endpoint: '/refresh',
    });
    res.clearCookie('token');
    res.clearCookie('refreshToken');
    res.status(401).json({ message: 'Invalid refresh token' });
  }
});

// Get current user
router.get('/me', async (req: Request, res: Response) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    const decoded = jwt.verify(token, getJwtSecret()) as { userId: number };
    const user = await getUserById(decoded.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
});

export default router;

