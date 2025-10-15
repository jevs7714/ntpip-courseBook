import apiClient from './api.config';
import type {
  ResourceActivity,
  CreateResourceActivityData,
  UpdateResourceActivityData,
  ResourceActivityResponse,
  ResourceActivityListResponse,
  SaveResourceActivityData,
} from '../types/resource-activity.types';

interface BackendResourceActivityResponse {
  success: boolean;
  message: string;
  data: ResourceActivity | null;
}

interface BackendResourceActivityListResponse {
  success: boolean;
  message: string;
  data: ResourceActivity[];
}

class ResourceActivityApiService {
  // Create new resource activity
  async createResourceActivity(activityData: CreateResourceActivityData): Promise<ResourceActivityResponse> {
    try {
      const response = await apiClient.post<BackendResourceActivityResponse>('/resource-activity', activityData);

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Create resource activity error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create resource activity',
        data: null,
      };
    }
  }

  // Get resource activity by user and course ID
  async getResourceActivityByUserAndCourse(userId: string, courseId: number): Promise<ResourceActivityResponse> {
    try {
      const response = await apiClient.get<BackendResourceActivityResponse>(
        `/resource-activity/user/${userId}/course/${courseId}`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get resource activity error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get resource activity',
        data: null,
      };
    }
  }

  // Get all resource activities by user
  async getAllResourceActivitiesByUser(userId: string): Promise<ResourceActivityListResponse> {
    try {
      const response = await apiClient.get<BackendResourceActivityListResponse>(
        `/resource-activity/user/${userId}`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Get all resource activities error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get resource activities',
        data: [],
      };
    }
  }

  // Update resource activity
  async updateResourceActivity(activityId: string, updateData: UpdateResourceActivityData): Promise<ResourceActivityResponse> {
    try {
      const response = await apiClient.put<BackendResourceActivityResponse>(
        `/resource-activity/${activityId}`,
        updateData
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Update resource activity error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update resource activity',
        data: null,
      };
    }
  }

  // Delete resource activity
  async deleteResourceActivity(activityId: string): Promise<ResourceActivityResponse> {
    try {
      const response = await apiClient.delete<BackendResourceActivityResponse>(
        `/resource-activity/${activityId}`
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: null,
      };
    } catch (error: any) {
      console.error('Delete resource activity error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete resource activity',
        data: null,
      };
    }
  }

  // Create or update resource activity (upsert)
  async saveResourceActivity(data: SaveResourceActivityData): Promise<ResourceActivityResponse> {
    try {
      const response = await apiClient.post<BackendResourceActivityResponse>(
        '/resource-activity/save',
        data
      );

      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
      };
    } catch (error: any) {
      console.error('Save resource activity error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to save resource activity',
        data: null,
      };
    }
  }
}

export const resourceActivityApiService = new ResourceActivityApiService();

