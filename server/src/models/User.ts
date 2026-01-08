import { AppDataSource } from '../config/dataSource.js';
import User from '../entities/User.js';
import { User as UserType } from '../types/index.js';

export const createUser = async (
  businessName: string,
  officeAddress: string,
  postCode: string,
  email: string,
  hashedPassword: string
): Promise<UserType> => {
  const userRepository = AppDataSource.getRepository(User);
  
  const newUser = userRepository.create({
    business_name: businessName,
    office_address: officeAddress,
    post_code: postCode,
    email: email,
    password: hashedPassword,
  });

  const savedUser = await userRepository.save(newUser);

  // Return user without password
  return {
    id: savedUser.id,
    business_name: savedUser.business_name,
    office_address: savedUser.office_address,
    post_code: savedUser.post_code,
    email: savedUser.email,
  };
};

export const getUserByEmail = async (email: string): Promise<UserType | null> => {
  const userRepository = AppDataSource.getRepository(User);
  
  const user = await userRepository.findOne({
    where: { email },
  });

  if (!user) {
    return null;
  }

  // Return user with password for authentication
  return {
    id: user.id,
    business_name: user.business_name,
    office_address: user.office_address,
    post_code: user.post_code,
    email: user.email,
    password: user.password,
  };
};

export const getUserById = async (id: number): Promise<UserType | null> => {
  const userRepository = AppDataSource.getRepository(User);
  
  const user = await userRepository.findOne({
    where: { id },
    select: ['id', 'business_name', 'office_address', 'post_code', 'email'],
  });

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    business_name: user.business_name,
    office_address: user.office_address,
    post_code: user.post_code,
    email: user.email,
  };
};

