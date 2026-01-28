export enum MediaType {
  MUSIC = 'MUSIC',
  VIDEO = 'VIDEO',
  IMAGE = 'IMAGE'
}

export enum PlaylistType {
  MANUAL = 'MANUAL',
  SMART = 'SMART'
}

export interface MediaItem {
  id: string;
  filename: string;
  filepath: string;
  title?: string;
  fileSize: number;
  mimeType: string;
  checksum: string;
  type: MediaType;
  libraryId: string;
  createdAt: string;
  updatedAt: string;
  musicMetadata?: MusicMetadata;
  videoMetadata?: VideoMetadata;
  imageMetadata?: ImageMetadata;
  tags?: Tag[];
  library?: Library;
}

export interface MusicMetadata {
  id: string;
  mediaItemId: string;
  artist?: string;
  album?: string;
  albumArtist?: string;
  genre?: string;
  year?: number;
  track?: number;
  duration?: number; // in seconds
  bitrate?: number;
  sampleRate?: number;
  channels?: number;
  codec?: string;
  hasAlbumArt: boolean;
}

export interface VideoMetadata {
  id: string;
  mediaItemId: string;
  title?: string;
  director?: string;
  genre?: string;
  year?: number;
  duration?: number; // in seconds
  width?: number;
  height?: number;
  framerate?: number;
  bitrate?: number;
  codec?: string;
  subtitle?: string;
  language?: string;
}

export interface ImageMetadata {
  id: string;
  mediaItemId: string;
  width?: number;
  height?: number;
  format?: string;
  colorSpace?: string;
  dpi?: number;
  dateTaken?: string;
  cameraModel?: string;
  cameraMake?: string;
  gpsLatitude?: number;
  gpsLongitude?: number;
}

export interface Library {
  id: string;
  name: string;
  path: string;
  type: MediaType;
  userId: string;
  isActive: boolean;
  lastScanned?: string;
  createdAt: string;
  updatedAt: string;
  mediaItems?: MediaItem[];
  _count?: {
    mediaItems: number;
  };
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  type: PlaylistType;
  isPublic: boolean;
  userId: string;
  rules?: SmartPlaylistRule[];
  createdAt: string;
  updatedAt: string;
  items: PlaylistItem[];
  _count?: {
    items: number;
  };
}

export interface PlaylistItem {
  id: string;
  playlistId: string;
  mediaItemId: string;
  position: number;
  addedAt: string;
  mediaItem: MediaItem;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
  mediaItems?: MediaItem[];
  _count?: {
    mediaItems: number;
  };
}

export interface SmartPlaylistRule {
  field: string;
  operator: 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'greaterThan' | 'lessThan' | 'between' | 'in' | 'exists';
  value: any;
  logicalOperator?: 'AND' | 'OR';
}

export interface CreateLibraryDTO {
  name: string;
  path: string;
  type: MediaType;
}

export interface CreatePlaylistDTO {
  name: string;
  description?: string;
  type: PlaylistType;
  rules?: SmartPlaylistRule[];
}

export interface CreateTagDTO {
  name: string;
  color?: string;
}

export interface ScanProgress {
  total: number;
  processed: number;
  percentage: number;
  currentFile?: string;
  errors: string[];
}

export interface PlaylistRecommendation {
  name: string;
  description: string;
  rules: SmartPlaylistRule[];
  estimatedCount: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface TagStats {
  totalTags: number;
  totalTaggedItems: number;
  averageTagsPerItem: number;
  mostUsedTag: Tag | null;
}

export interface UploadResult {
  filename: string;
  status: 'success' | 'error';
  error?: string;
}

// UI State types
export interface MediaGridState {
  selectedItems: Set<string>;
  viewMode: 'grid' | 'list';
  sortBy: 'name' | 'date' | 'size' | 'type';
  sortOrder: 'asc' | 'desc';
  filterType?: MediaType;
}

export interface PlaylistEditorState {
  isEditing: boolean;
  draggedItem?: string;
  dropTarget?: string;
  selectedItems: Set<string>;
}

export interface SearchFilters {
  query?: string;
  type?: MediaType;
  libraryId?: string;
  tags?: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  sizeRange?: {
    min: number;
    max: number;
  };
}

// Context types
export interface MediaContextState {
  libraries: Library[];
  currentLibrary?: Library;
  mediaItems: MediaItem[];
  selectedItems: Set<string>;
  isLoading: boolean;
  error?: string;
  filters: SearchFilters;
  gridState: MediaGridState;
}

export interface PlaylistContextState {
  playlists: Playlist[];
  currentPlaylist?: Playlist;
  recommendations: PlaylistRecommendation[];
  selectedPlaylists: Set<string>;
  editorState: PlaylistEditorState;
  isLoading: boolean;
  error?: string;
}

export interface TagContextState {
  tags: Tag[];
  popularTags: Tag[];
  selectedTags: Set<string>;
  stats: TagStats;
  isLoading: boolean;
  error?: string;
}