import api from './mediaApi';
import {
  Playlist,
  CreatePlaylistDTO,
  PlaylistRecommendation,
  PlaylistType,
  SmartPlaylistRule,
  ApiResponse,
  PaginatedResponse
} from '../types';

export const playlistApi = {
  // Get all playlists
  getPlaylists: async (params: {
    page?: number;
    limit?: number;
  }): Promise<PaginatedResponse<Playlist>> => {
    const response = await api.get('/playlists', { params });
    return response.data;
  },

  // Get single playlist
  getPlaylist: async (id: string): Promise<ApiResponse<Playlist>> => {
    const response = await api.get(`/playlists/${id}`);
    return response.data;
  },

  // Create playlist
  createPlaylist: async (data: CreatePlaylistDTO): Promise<ApiResponse<Playlist>> => {
    const response = await api.post('/playlists', data);
    return response.data;
  },

  // Update playlist
  updatePlaylist: async (id: string, data: Partial<CreatePlaylistDTO>): Promise<ApiResponse<Playlist>> => {
    const response = await api.put(`/playlists/${id}`, data);
    return response.data;
  },

  // Delete playlist
  deletePlaylist: async (id: string): Promise<ApiResponse<void>> => {
    const response = await api.delete(`/playlists/${id}`);
    return response.data;
  },

  // Add items to playlist
  addItemsToPlaylist: async (playlistId: string, mediaItemIds: string[]): Promise<ApiResponse<void>> => {
    const response = await api.post(`/playlists/${playlistId}/items`, { mediaItemIds });
    return response.data;
  },

  // Remove item from playlist
  removeItemFromPlaylist: async (playlistId: string, mediaItemId: string): Promise<ApiResponse<void>> => {
    const response = await api.delete(`/playlists/${playlistId}/items/${mediaItemId}`);
    return response.data;
  },

  // Reorder playlist items
  reorderPlaylistItems: async (playlistId: string, itemId: string, newPosition: number): Promise<ApiResponse<void>> => {
    const response = await api.put(`/playlists/${playlistId}/items/${itemId}/position`, { newPosition });
    return response.data;
  },

  // Refresh smart playlist
  refreshSmartPlaylist: async (id: string): Promise<ApiResponse<void>> => {
    const response = await api.post(`/playlists/${id}/refresh`);
    return response.data;
  },

  // Get recommended playlists
  getRecommendations: async (): Promise<ApiResponse<PlaylistRecommendation[]>> => {
    const response = await api.get('/playlists/recommendations/suggested');
    return response.data;
  },
};

// Smart playlist rule builders
export const ruleBuilders = {
  // Music rules
  musicGenre: (genre: string): SmartPlaylistRule => ({
    field: 'musicMetadata.genre',
    operator: 'equals',
    value: genre
  }),

  musicArtist: (artist: string): SmartPlaylistRule => ({
    field: 'musicMetadata.artist',
    operator: 'equals',
    value: artist
  }),

  musicYear: (year: number): SmartPlaylistRule => ({
    field: 'musicMetadata.year',
    operator: 'equals',
    value: year
  }),

  musicYearRange: (startYear: number, endYear: number): SmartPlaylistRule => ({
    field: 'musicMetadata.year',
    operator: 'between',
    value: [startYear, endYear]
  }),

  musicDuration: (minSeconds: number, maxSeconds: number): SmartPlaylistRule => ({
    field: 'musicMetadata.duration',
    operator: 'between',
    value: [minSeconds, maxSeconds]
  }),

  musicBitrate: (minBitrate: number): SmartPlaylistRule => ({
    field: 'musicMetadata.bitrate',
    operator: 'greaterThan',
    value: minBitrate
  }),

  // Video rules
  videoGenre: (genre: string): SmartPlaylistRule => ({
    field: 'videoMetadata.genre',
    operator: 'equals',
    value: genre
  }),

  videoYear: (year: number): SmartPlaylistRule => ({
    field: 'videoMetadata.year',
    operator: 'equals',
    value: year
  }),

  videoResolution: (minWidth: number): SmartPlaylistRule => ({
    field: 'videoMetadata.width',
    operator: 'greaterThan',
    value: minWidth
  }),

  // General rules
  mediaType: (type: string): SmartPlaylistRule => ({
    field: 'type',
    operator: 'equals',
    value: type
  }),

  fileSize: (minSize: number, maxSize?: number): SmartPlaylistRule => ({
    field: 'fileSize',
    operator: maxSize ? 'between' : 'greaterThan',
    value: maxSize ? [minSize, maxSize] : minSize
  }),

  recentlyAdded: (days: number): SmartPlaylistRule => ({
    field: 'createdAt',
    operator: 'greaterThan',
    value: new Date(Date.now() - days * 24 * 60 * 60 * 1000)
  }),

  titleContains: (text: string): SmartPlaylistRule => ({
    field: 'title',
    operator: 'contains',
    value: text
  }),

  // Combine rules with logical operators
  and: (rule: SmartPlaylistRule): SmartPlaylistRule => ({
    ...rule,
    logicalOperator: 'AND'
  }),

  or: (rule: SmartPlaylistRule): SmartPlaylistRule => ({
    ...rule,
    logicalOperator: 'OR'
  }),
};

// Predefined playlist templates
export const playlistTemplates = {
  recentlyAdded: (days: number = 30): CreatePlaylistDTO => ({
    name: 'Recently Added',
    description: `Media added in the last ${days} days`,
    type: PlaylistType.SMART,
    rules: [ruleBuilders.recentlyAdded(days)]
  }),

  highQualityMusic: (): CreatePlaylistDTO => ({
    name: 'High Quality Music',
    description: 'Music with bitrate >= 320kbps',
    type: PlaylistType.SMART,
    rules: [
      ruleBuilders.mediaType('MUSIC'),
      ruleBuilders.and(ruleBuilders.musicBitrate(320))
    ]
  }),

  musicByGenre: (genre: string): CreatePlaylistDTO => ({
    name: `${genre} Music`,
    description: `All your ${genre.toLowerCase()} music`,
    type: PlaylistType.SMART,
    rules: [
      ruleBuilders.mediaType('MUSIC'),
      ruleBuilders.and(ruleBuilders.musicGenre(genre))
    ]
  }),

  musicByArtist: (artist: string): CreatePlaylistDTO => ({
    name: `${artist}`,
    description: `All music by ${artist}`,
    type: PlaylistType.SMART,
    rules: [
      ruleBuilders.mediaType('MUSIC'),
      ruleBuilders.and(ruleBuilders.musicArtist(artist))
    ]
  }),

  musicByDecade: (decade: number): CreatePlaylistDTO => ({
    name: `${decade}s Music`,
    description: `Music from the ${decade}s`,
    type: PlaylistType.SMART,
    rules: [
      ruleBuilders.mediaType('MUSIC'),
      ruleBuilders.and(ruleBuilders.musicYearRange(decade, decade + 9))
    ]
  }),

  largeFiles: (minSizeMB: number = 100): CreatePlaylistDTO => ({
    name: 'Large Files',
    description: `Files larger than ${minSizeMB}MB`,
    type: PlaylistType.SMART,
    rules: [ruleBuilders.fileSize(minSizeMB * 1024 * 1024)]
  }),

  hdVideos: (): CreatePlaylistDTO => ({
    name: 'HD Videos',
    description: 'Videos with resolution >= 1280px width',
    type: PlaylistType.SMART,
    rules: [
      ruleBuilders.mediaType('VIDEO'),
      ruleBuilders.and(ruleBuilders.videoResolution(1280))
    ]
  }),

  shortTracks: (maxMinutes: number = 3): CreatePlaylistDTO => ({
    name: 'Short Tracks',
    description: `Music tracks shorter than ${maxMinutes} minutes`,
    type: PlaylistType.SMART,
    rules: [
      ruleBuilders.mediaType('MUSIC'),
      ruleBuilders.and(ruleBuilders.musicDuration(0, maxMinutes * 60))
    ]
  }),

  longTracks: (minMinutes: number = 10): CreatePlaylistDTO => ({
    name: 'Long Tracks',
    description: `Music tracks longer than ${minMinutes} minutes`,
    type: PlaylistType.SMART,
    rules: [
      ruleBuilders.mediaType('MUSIC'),
      ruleBuilders.and({
        field: 'musicMetadata.duration',
        operator: 'greaterThan',
        value: minMinutes * 60
      })
    ]
  }),
};