import 'reflect-metadata';
import dotenv from 'dotenv';
import { DataSource } from 'typeorm';
import { getEnvConfig } from '../utils/envValidator.js';
import User from '../entities/User.js';
import Property from '../entities/Property.js';
import RefreshToken from '../entities/RefreshToken.js';

// Ensure dotenv is loaded before reading env vars
dotenv.config();

const env = getEnvConfig();

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: env.DB_HOST,
  port: 3306,
  username: env.DB_USER,
  password: env.DB_PASSWORD || '',
  database: env.DB_NAME,
  synchronize: false, // Never use synchronize in production
  logging: env.NODE_ENV === 'development',
  entities: [User, Property, RefreshToken],
  migrations: [],
  subscribers: [],
  extra: {
    connectionLimit: 10,
  },
});

export default AppDataSource;

