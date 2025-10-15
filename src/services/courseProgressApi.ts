import apiClient from './api.config';
import type {
  CourseProgress,
  CreateCourseProgressData,
  UpdateCourseProgressData,
  CourseProgressResponse,
  CourseProgressListResponse,
  InitializeCoursesData,
} from '../types/course-progress.types';

interface BackendCourseProgressResponse {
  success: boolean;
  message: string;
  data: CourseProgress | null;
}

interface BackendCourseProgressListResponse {
  success: boolean;
  message: string;
  data: CourseProgress[];
}

class CourseProgressApiService {
  // Create new course progress
  async createCourseProgress(progressData: CreateCourseProgressData): Promise<CourseProgressResponse> {
    try {
      const response = await apiClient.post<BackendCourseProgressResponse>('/course-progress', progressData);

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Create course progress error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create course progress',
        data: null,
      };
    }
  }

  // Get course progress by user and course ID
  async getCourseProgressByUserAndCourse(userId: string, courseId: number): Promise<CourseProgressResponse> {
    try {
      const response = await apiClient.get<BackendCourseProgressResponse>(
        `/course-progress/user/${userId}/course/${courseId}`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get course progress error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get course progress',
        data: null,
      };
    }
  }

  // Get all course progress by user
  async getAllCourseProgressByUser(userId: string): Promise<CourseProgressListResponse> {
    try {
      const response = await apiClient.get<BackendCourseProgressListResponse>(
        `/course-progress/user/${userId}`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get all course progress error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get course progress',
        data: [],
      };
    }
  }

  // Get all course progress by enrollment
  async getAllCourseProgressByEnrollment(enrollmentId: string): Promise<CourseProgressListResponse> {
    try {
      const response = await apiClient.get<BackendCourseProgressListResponse>(
        `/course-progress/enrollment/${enrollmentId}`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get course progress by enrollment error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get course progress',
        data: [],
      };
    }
  }

  // Update course progress
  async updateCourseProgress(progressId: string, updateData: UpdateCourseProgressData): Promise<CourseProgressResponse> {
    try {
      const response = await apiClient.put<BackendCourseProgressResponse>(
        `/course-progress/${progressId}`,
        updateData
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Update course progress error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update course progress',
        data: null,
      };
    }
  }

  // Delete course progress
  async deleteCourseProgress(progressId: string): Promise<CourseProgressResponse> {
    try {
      const response = await apiClient.delete<BackendCourseProgressResponse>(
        `/course-progress/${progressId}`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: null,
      };
    } catch (error: any) {
      console.error('Delete course progress error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete course progress',
        data: null,
      };
    }
  }

  // Initialize all courses for an enrollment
  async initializeCoursesForEnrollment(data: InitializeCoursesData): Promise<CourseProgressListResponse> {
    try {
      const response = await apiClient.post<BackendCourseProgressListResponse>(
        '/course-progress/initialize',
        data
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Initialize courses error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to initialize courses',
        data: [],
      };
    }
  }

  // Verify certificate by certificate ID
  async verifyCertificate(certificateId: string): Promise<any> {
    try {
      const response = await apiClient.get<any>(
        `/course-progress/verify-certificate/${certificateId}`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Verify certificate error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to verify certificate',
        data: null,
      };
    }
  }
}

export const courseProgressApiService = new CourseProgressApiService();

