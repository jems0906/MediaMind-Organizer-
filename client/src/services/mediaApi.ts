import axios from 'axios';
import { 
  MediaItem, 
  Library, 
  CreateLibraryDTO, 
  MediaType, 
  ScanProgress, 
  ApiResponse, 
  PaginatedResponse 
} from '../types';

const API_BASE = 'http://localhost:3002/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'x-user-id': 'default-user', // In a real app, this would come from auth
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const message = error.response?.data?.error || error.message || 'An error occurred';
    console.error('API Error:', message);
    return Promise.reject(new Error(message));
  }
);

// Media API endpoints
export const mediaApi = {
  // Get media items with pagination and filtering
  getMediaItems: async (params: {
    libraryId?: string;
    type?: MediaType;
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<PaginatedResponse<MediaItem>> => {
    const response = await api.get('/media', { params });
    return response.data;
  },

  // Get single media item
  getMediaItem: async (id: string): Promise<ApiResponse<MediaItem>> => {
    const response = await api.get(`/media/${id}`);
    return response.data;
  },

  // Update media item
  updateMediaItem: async (id: string, data: Partial<MediaItem>): Promise<ApiResponse<MediaItem>> => {
    const response = await api.put(`/media/${id}`, data);
    return response.data;
  },

  // Delete media item
  deleteMediaItem: async (id: string): Promise<ApiResponse<void>> => {
    const response = await api.delete(`/media/${id}`);
    return response.data;
  },

  // Upload files
  uploadFiles: async (files: File[], libraryId: string): Promise<ApiResponse<any[]>> => {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });
    formData.append('libraryId', libraryId);

    const response = await api.post('/media/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

// Library API endpoints
export const libraryApi = {
  // Get libraries
  getLibraries: async (): Promise<ApiResponse<Library[]>> => {
    const response = await api.get('/libraries');
    return response.data;
  },

  // Create library
  createLibrary: async (data: CreateLibraryDTO): Promise<ApiResponse<Library>> => {
    const response = await api.post('/libraries', data);
    return response.data;
  },

  // Delete library
  deleteLibrary: async (id: string): Promise<ApiResponse<void>> => {
    const response = await api.delete(`/libraries/${id}`);
    return response.data;
  },

  // Start library scan
  startScan: async (id: string): Promise<ApiResponse<{ scanId: string; message: string }>> => {
    const response = await api.post(`/libraries/${id}/scan`);
    return response.data;
  },

  // Get scan progress
  getScanProgress: async (id: string): Promise<ApiResponse<ScanProgress | null>> => {
    const response = await api.get(`/libraries/${id}/scan-progress`);
    return response.data;
  },
};

// Health check
export const healthApi = {
  check: async (): Promise<ApiResponse<{
    status: string;
    timestamp: string;
    uptime: number;
    memory: any;
  }>> => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;