import { AppDataSource } from '../config/dataSource.js';
import RefreshToken from '../entities/RefreshToken.js';
import crypto from 'crypto';
import { MoreThan } from 'typeorm';

export interface RefreshTokenType {
  id: number;
  user_id: number;
  token: string;
  expires_at: Date;
  created_at: Date;
}

export const createRefreshToken = async (userId: number, expiresInDays: number = 7): Promise<string> => {
  const refreshTokenRepository = AppDataSource.getRepository(RefreshToken);
  
  // Generate a secure random token
  const token = crypto.randomBytes(64).toString('hex');
  
  // Calculate expiration date
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + expiresInDays);

  // Create and save token
  const refreshToken = refreshTokenRepository.create({
    user_id: userId,
    token,
    expires_at: expiresAt,
  });

  await refreshTokenRepository.save(refreshToken);

  return token;
};

export const getRefreshToken = async (token: string): Promise<RefreshTokenType | null> => {
  const refreshTokenRepository = AppDataSource.getRepository(RefreshToken);
  
  const refreshToken = await refreshTokenRepository.findOne({
    where: {
      token,
      expires_at: MoreThan(new Date()),
    },
  });

  if (!refreshToken) {
    return null;
  }

  return {
    id: refreshToken.id,
    user_id: refreshToken.user_id,
    token: refreshToken.token,
    expires_at: refreshToken.expires_at,
    created_at: refreshToken.created_at,
  };
};

export const deleteRefreshToken = async (token: string): Promise<void> => {
  const refreshTokenRepository = AppDataSource.getRepository(RefreshToken);
  
  await refreshTokenRepository.delete({ token });
};

export const deleteAllUserRefreshTokens = async (userId: number): Promise<void> => {
  const refreshTokenRepository = AppDataSource.getRepository(RefreshToken);
  
  await refreshTokenRepository.delete({ user_id: userId });
};

export const deleteExpiredTokens = async (): Promise<void> => {
  const refreshTokenRepository = AppDataSource.getRepository(RefreshToken);
  
  await refreshTokenRepository
    .createQueryBuilder()
    .delete()
    .where('expires_at < :now', { now: new Date() })
    .execute();
};

