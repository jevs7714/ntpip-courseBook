// Authentication Types

export interface UserProfile {
  uid: string;
  email: string;
  fullname: string;
  username: string;
  employee_id?: string;
  department?: string;
  position?: string;
  role: 'student' | 'instructor' | 'admin';
  profile_image_url?: string;
  phone_number?: string;
  office_location?: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
  last_login?: Date;
}

export interface SignupData {
  fullname: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginData {
  username: string;
  password: string;
  rememberMe: boolean;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: UserProfile;
    token: string;
  } | null;
}
