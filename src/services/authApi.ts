import apiClient from './api.config';
import type { UserProfile, SignupData, LoginData, AuthResponse } from '../types/auth.types';

interface BackendAuthResponse {
  success: boolean;
  message: string;
  data: {
    user: UserProfile;
    token: string;
  } | null;
}

class AuthApiService {
  // Sign up new user via backend
  async signup(userData: SignupData): Promise<AuthResponse> {
    try {
      // Don't send confirmPassword to backend - it's already validated in frontend
      const response = await apiClient.post<BackendAuthResponse>('/auth/signup', {
        fullname: userData.fullname,
        email: userData.email,
        password: userData.password,
      });

      console.log('Signup response:', response.data);

      if (response.data.success && response.data.data) {
        // Store token in localStorage
        localStorage.setItem('authToken', response.data.data.token);
        localStorage.setItem('userProfile', JSON.stringify(response.data.data.user));

        return {
          success: true,
          message: response.data.message,
          data: response.data.data,
        };
      }

      return {
        success: false,
        message: response.data.message,
        data: null,
      };
    } catch (error: any) {
      console.error('Signup API error:', error);
      console.error('Error response:', error.response);
      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Network error. Please try again.',
        data: null,
      };
    }
  }

  // Login user via backend
  async login(loginData: LoginData): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<BackendAuthResponse>('/auth/login', {
        username: loginData.username,
        password: loginData.password,
      });

      if (response.data.success && response.data.data) {
        // Store token and user profile
        localStorage.setItem('authToken', response.data.data.token);
        localStorage.setItem('userProfile', JSON.stringify(response.data.data.user));

        // Remember me functionality
        if (loginData.rememberMe) {
          localStorage.setItem('rememberMe', 'true');
        } else {
          localStorage.removeItem('rememberMe');
        }

        return {
          success: true,
          message: response.data.message,
          data: response.data.data,
        };
      }

      return {
        success: false,
        message: response.data.message,
        data: null,
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Network error. Please try again.',
        data: null,
      };
    }
  }

  // Get user profile via backend
  async getProfile(): Promise<AuthResponse> {
    try {
      const response = await apiClient.get<BackendAuthResponse>('/auth/profile');

      if (response.data.success && response.data.data) {
        // Update stored user profile
        localStorage.setItem('userProfile', JSON.stringify(response.data.data.user));

        return {
          success: true,
          message: response.data.message,
          data: response.data.data,
        };
      }

      return {
        success: false,
        message: response.data.message,
        data: null,
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch profile',
        data: null,
      };
    }
  }

  // Logout user
  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userProfile');
    localStorage.removeItem('rememberMe');
  }

  // Get current user from localStorage
  getCurrentUser(): UserProfile | null {
    const userProfile = localStorage.getItem('userProfile');
    if (userProfile) {
      return JSON.parse(userProfile);
    }
    return null;
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!localStorage.getItem('authToken');
  }

  // Get auth token
  getToken(): string | null {
    return localStorage.getItem('authToken');
  }
}

export const authApiService = new AuthApiService();
