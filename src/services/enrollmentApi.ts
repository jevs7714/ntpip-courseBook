import apiClient from './api.config';
import type {
  Enrollment,
  CreateEnrollmentData,
  UpdateEnrollmentData,
  EnrollmentResponse,
  EnrollmentsResponse,
  UpdateProgressData,
} from '../types/enrollment.types';

interface BackendEnrollmentResponse {
  success: boolean;
  message: string;
  data: Enrollment | null;
}

interface BackendEnrollmentsResponse {
  success: boolean;
  message: string;
  data: Enrollment[];
}

class EnrollmentApiService {
  // Create new enrollment
  async createEnrollment(enrollmentData: CreateEnrollmentData): Promise<EnrollmentResponse> {
    try {
      const response = await apiClient.post<BackendEnrollmentResponse>('/enrollment', enrollmentData);

      if (response.data.success && response.data.data) {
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
      console.error('Create enrollment error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create enrollment',
        data: null,
      };
    }
  }

  // Get enrollment by user ID (latest enrollment)
  async getEnrollmentByUserId(userId: string): Promise<EnrollmentResponse> {
    try {
      const response = await apiClient.get<BackendEnrollmentResponse>(`/enrollment/user/${userId}`);

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get enrollment error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get enrollment',
        data: null,
      };
    }
  }

  // Get enrollment by user ID and coursebook ID
  async getEnrollmentByUserAndCoursebook(userId: string, coursebookId: number): Promise<EnrollmentResponse> {
    try {
      const response = await apiClient.get<BackendEnrollmentResponse>(
        `/enrollment/user/${userId}/coursebook/${coursebookId}`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get enrollment by coursebook error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get enrollment',
        data: null,
      };
    }
  }

  // Get all enrollments by user ID
  async getAllEnrollmentsByUserId(userId: string): Promise<EnrollmentsResponse> {
    try {
      const response = await apiClient.get<BackendEnrollmentsResponse>(`/enrollment/user/${userId}/all`);

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get all enrollments error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get enrollments',
        data: [],
      };
    }
  }

  // Get enrollment by enrollment ID
  async getEnrollmentById(enrollmentId: string): Promise<EnrollmentResponse> {
    try {
      const response = await apiClient.get<BackendEnrollmentResponse>(`/enrollment/${enrollmentId}`);

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get enrollment by ID error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get enrollment',
        data: null,
      };
    }
  }

  // Get all enrollments (admin)
  async getAllEnrollments(): Promise<EnrollmentsResponse> {
    try {
      const response = await apiClient.get<BackendEnrollmentsResponse>('/enrollment');

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get all enrollments error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get enrollments',
        data: [],
      };
    }
  }

  // Update enrollment
  async updateEnrollment(enrollmentId: string, updateData: UpdateEnrollmentData): Promise<EnrollmentResponse> {
    try {
      const response = await apiClient.put<BackendEnrollmentResponse>(`/enrollment/${enrollmentId}`, updateData);

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Update enrollment error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update enrollment',
        data: null,
      };
    }
  }

  // Update progress
  async updateProgress(enrollmentId: string, progressData: UpdateProgressData): Promise<EnrollmentResponse> {
    try {
      const response = await apiClient.put<BackendEnrollmentResponse>(
        `/enrollment/${enrollmentId}/progress`,
        progressData
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Update progress error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update progress',
        data: null,
      };
    }
  }

  // Delete enrollment
  async deleteEnrollment(enrollmentId: string): Promise<EnrollmentResponse> {
    try {
      const response = await apiClient.delete<BackendEnrollmentResponse>(`/enrollment/${enrollmentId}`);

      return {
        success: response.data.success,
        message: response.data.message,
        data: null,
      };
    } catch (error: any) {
      console.error('Delete enrollment error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete enrollment',
        data: null,
      };
    }
  }

  // Helper: Get current user's enrollment
  async getCurrentUserEnrollment(): Promise<EnrollmentResponse> {
    try {
      const userProfile = localStorage.getItem('userProfile');
      if (!userProfile) {
        return {
          success: false,
          message: 'User not logged in',
          data: null,
        };
      }

      const user = JSON.parse(userProfile);
      return await this.getEnrollmentByUserId(user.uid);
    } catch (error: any) {
      console.error('Get current user enrollment error:', error);
      return {
        success: false,
        message: 'Failed to get current user enrollment',
        data: null,
      };
    }
  }

  // Helper: Format time spent for display
  formatTimeSpent(minutes: number): string {
    if (minutes < 60) {
      return `${minutes} min${minutes !== 1 ? 's' : ''}`;
    }

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours < 24) {
      if (remainingMinutes === 0) {
        return `${hours} hr${hours !== 1 ? 's' : ''}`;
      }
      return `${hours} hr${hours !== 1 ? 's' : ''} ${remainingMinutes} min${remainingMinutes !== 1 ? 's' : ''}`;
    }

    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;

    if (remainingHours === 0) {
      return `${days} day${days !== 1 ? 's' : ''}`;
    }
    return `${days} day${days !== 1 ? 's' : ''} ${remainingHours} hr${remainingHours !== 1 ? 's' : ''}`;
  }
}

export const enrollmentApiService = new EnrollmentApiService();

