/**
 * Environment variable validator
 * Validates required environment variables on server startup
 */

interface EnvConfig {
  DB_HOST: string;
  DB_USER: string;
  DB_PASSWORD: string;
  DB_NAME: string;
  JWT_SECRET: string;
  JWT_REFRESH_SECRET: string;
  PORT: string;
  CORS_ORIGIN: string;
  NODE_ENV: string;
}

const requiredEnvVars = [
  'DB_HOST',
  'DB_USER',
  'DB_PASSWORD',
  'DB_NAME',
  'JWT_SECRET',
  'JWT_REFRESH_SECRET',
  'CORS_ORIGIN',
] as const;

export const validateEnv = (): void => {
  const missing: string[] = [];
  const nodeEnv = process.env.NODE_ENV || 'development';

  for (const envVar of requiredEnvVars) {
    // Allow empty string for DB_PASSWORD in development (common for local MySQL)
    if (envVar === 'DB_PASSWORD' && nodeEnv !== 'production') {
      // Allow empty string, but the variable must be defined
      if (process.env[envVar] === undefined) {
        missing.push(envVar);
      }
    } else if (!process.env[envVar]) {
      missing.push(envVar);
    }
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}\n` +
      'Please check your .env file or copy server/.env.example to server/.env'
    );
  }

  // Warn if using default/weak secrets in production
  if (nodeEnv === 'production') {
    if (process.env.JWT_SECRET?.includes('your-secret-key') || 
        process.env.JWT_SECRET?.includes('change-in-production')) {
      throw new Error(
        'JWT_SECRET must be changed from default value in production environment'
      );
    }
    if (process.env.JWT_REFRESH_SECRET?.includes('your-refresh-secret-key') ||
        process.env.JWT_REFRESH_SECRET?.includes('change-in-production')) {
      throw new Error(
        'JWT_REFRESH_SECRET must be changed from default value in production environment'
      );
    }
  }
};

export const getEnvConfig = (): EnvConfig => {
  return {
    DB_HOST: process.env.DB_HOST!,
    DB_USER: process.env.DB_USER!,
    DB_PASSWORD: process.env.DB_PASSWORD || '', // Allow empty string
    DB_NAME: process.env.DB_NAME!,
    JWT_SECRET: process.env.JWT_SECRET!,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET!,
    PORT: process.env.PORT || '5000',
    CORS_ORIGIN: process.env.CORS_ORIGIN!,
    NODE_ENV: process.env.NODE_ENV || 'development',
  };
};

