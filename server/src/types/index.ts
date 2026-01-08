import { Request } from 'express';

export interface User {
  id: number;
  business_name: string;
  office_address: string;
  post_code: string;
  email: string;
  password?: string;
}

export interface Property {
  id: number;
  user_id: number;
  property_name: string;
  address: string;
  city: string;
  country: string;
  post_code: string;
  property_reference?: string;
  property_value?: number;
  property_type?: string;
  access_property?: string;
  property_status: 'Sale' | 'Let';
  dimension?: number;
  bedrooms?: number;
  bathrooms?: number;
  floors?: number;
  parking: boolean;
  garden: boolean;
  garage: boolean;
  marketing_percentage: number;
  compliance_percentage: number;
  image_url?: string;
}

export interface AuthRequest extends Request {
  userId?: number;
  file?: Express.Multer.File;
}

