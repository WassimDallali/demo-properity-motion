export interface User {
  id: number;
  business_name: string;
  office_address: string;
  post_code: string;
  email: string;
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
  created_at: string;
  updated_at: string;
}

export interface Booking {
  id: number;
  service_name: string;
  total: number;
  status: 'Completed' | 'In progress' | 'Pending';
}

export interface DashboardData {
  marketing: {
    completed: number;
    remaining: number;
  };
  compliance: {
    completed: number;
    remaining: number;
  };
  bookings: Booking[];
  upcoming: Array<{ id: number; service_name: string }>;
  inProgress: Array<{ id: number; service_name: string }>;
  completed: Array<{ id: number; service_name: string }>;
}

export interface AuthResponse {
  user: User;
  message: string;
}

