import apiClient from './api.config';
import type {
  QuizResult,
  CreateQuizResultData,
  UpdateQuizResultData,
  QuizResultResponse,
  QuizResultsResponse,
} from '../types/quiz-result.types';

interface BackendQuizResultResponse {
  success: boolean;
  message: string;
  data: QuizResult | null;
}

interface BackendQuizResultsResponse {
  success: boolean;
  message: string;
  data: QuizResult[];
}

class QuizResultApiService {
  // Create new quiz result
  async createQuizResult(quizData: CreateQuizResultData): Promise<QuizResultResponse> {
    try {
      const response = await apiClient.post<BackendQuizResultResponse>('/quiz-result', quizData);

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Create quiz result error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to save quiz result',
        data: null,
      };
    }
  }

  // Get quiz results by user and course ID
  async getQuizResultsByUserAndCourse(userId: string, courseId: number): Promise<QuizResultsResponse> {
    try {
      const response = await apiClient.get<BackendQuizResultsResponse>(
        `/quiz-result/user/${userId}/course/${courseId}`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get quiz results error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get quiz results',
        data: [],
      };
    }
  }

  // Get latest quiz result for a course
  async getLatestQuizResult(userId: string, courseId: number): Promise<QuizResultResponse> {
    try {
      const response = await apiClient.get<BackendQuizResultResponse>(
        `/quiz-result/user/${userId}/course/${courseId}/latest`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get latest quiz result error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get latest quiz result',
        data: null,
      };
    }
  }

  // Get attempt count for a course
  async getAttemptCount(userId: string, courseId: number): Promise<number> {
    try {
      const response = await apiClient.get<{ success: boolean; message: string; data: { attempts: number } }>(
        `/quiz-result/user/${userId}/course/${courseId}/attempts`
      );

      return response.data.data.attempts;
    } catch (error: any) {
      console.error('Get attempt count error:', error);
      return 0;
    }
  }

  // Get all quiz results by user
  async getAllQuizResultsByUser(userId: string): Promise<QuizResultsResponse> {
    try {
      const response = await apiClient.get<BackendQuizResultsResponse>(
        `/quiz-result/user/${userId}`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get all quiz results error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get quiz results',
        data: [],
      };
    }
  }

  // Update quiz result
  async updateQuizResult(quizResultId: string, updateData: UpdateQuizResultData): Promise<QuizResultResponse> {
    try {
      const response = await apiClient.put<BackendQuizResultResponse>(
        `/quiz-result/${quizResultId}`,
        updateData
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Update quiz result error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update quiz result',
        data: null,
      };
    }
  }

  // Delete quiz result
  async deleteQuizResult(quizResultId: string): Promise<QuizResultResponse> {
    try {
      const response = await apiClient.delete<BackendQuizResultResponse>(
        `/quiz-result/${quizResultId}`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: null,
      };
    } catch (error: any) {
      console.error('Delete quiz result error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete quiz result',
        data: null,
      };
    }
  }
}

export const quizResultApiService = new QuizResultApiService();

