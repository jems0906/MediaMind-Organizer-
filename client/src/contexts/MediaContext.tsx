import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { toast } from 'react-hot-toast';
import { 
  MediaContextState, 
  MediaItem, 
  Library, 
  CreateLibraryDTO, 
  SearchFilters,
  MediaGridState
} from '../types';
import { mediaApi, libraryApi } from '../services/mediaApi';

// Action types
type MediaAction =
  | { type: 'SET_LIBRARIES'; payload: Library[] }
  | { type: 'SET_CURRENT_LIBRARY'; payload: Library | undefined }
  | { type: 'SET_MEDIA_ITEMS'; payload: MediaItem[] }
  | { type: 'SELECT_ITEM'; payload: string }
  | { type: 'DESELECT_ITEM'; payload: string }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'SELECT_ALL'; payload: string[] }
  | { type: 'SET_FILTERS'; payload: Partial<SearchFilters> }
  | { type: 'SET_GRID_STATE'; payload: Partial<MediaGridState> }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | undefined };

// Initial state
const initialState: MediaContextState = {
  libraries: [],
  currentLibrary: undefined,
  mediaItems: [],
  selectedItems: new Set(),
  isLoading: false,
  error: undefined,
  filters: {},
  gridState: {
    selectedItems: new Set(),
    viewMode: 'grid',
    sortBy: 'name',
    sortOrder: 'asc',
  }
};

// Reducer
function mediaReducer(state: MediaContextState, action: MediaAction): MediaContextState {
  switch (action.type) {
    case 'SET_LIBRARIES':
      return { ...state, libraries: action.payload };
    
    case 'SET_CURRENT_LIBRARY':
      return { ...state, currentLibrary: action.payload };
    
    case 'SET_MEDIA_ITEMS':
      return { ...state, mediaItems: action.payload };
    
    case 'SELECT_ITEM': {
      const newSelected = new Set(state.selectedItems);
      newSelected.add(action.payload);
      return { 
        ...state, 
        selectedItems: newSelected,
        gridState: {
          ...state.gridState,
          selectedItems: newSelected
        }
      };
    }
    
    case 'DESELECT_ITEM': {
      const newSelected = new Set(state.selectedItems);
      newSelected.delete(action.payload);
      return { 
        ...state, 
        selectedItems: newSelected,
        gridState: {
          ...state.gridState,
          selectedItems: newSelected
        }
      };
    }
    
    case 'CLEAR_SELECTION':
      return { 
        ...state, 
        selectedItems: new Set(),
        gridState: {
          ...state.gridState,
          selectedItems: new Set()
        }
      };
    
    case 'SELECT_ALL': {
      const newSelected = new Set(action.payload);
      return { 
        ...state, 
        selectedItems: newSelected,
        gridState: {
          ...state.gridState,
          selectedItems: newSelected
        }
      };
    }
    
    case 'SET_FILTERS':
      return { 
        ...state, 
        filters: { ...state.filters, ...action.payload }
      };
    
    case 'SET_GRID_STATE':
      return {
        ...state,
        gridState: { ...state.gridState, ...action.payload }
      };
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    default:
      return state;
  }
}

// Context
const MediaContext = createContext<{
  state: MediaContextState;
  dispatch: React.Dispatch<MediaAction>;
  actions: {
    loadLibraries: () => void;
    createLibrary: (data: CreateLibraryDTO) => Promise<void>;
    deleteLibrary: (id: string) => Promise<void>;
    selectLibrary: (library: Library | undefined) => void;
    startScan: (libraryId: string) => Promise<void>;
    loadMediaItems: (params?: any) => void;
    selectItem: (id: string) => void;
    deselectItem: (id: string) => void;
    clearSelection: () => void;
    selectAll: () => void;
    setFilters: (filters: Partial<SearchFilters>) => void;
    setGridState: (state: Partial<MediaGridState>) => void;
    updateMediaItem: (id: string, data: Partial<MediaItem>) => Promise<void>;
    deleteMediaItem: (id: string) => Promise<void>;
    uploadFiles: (files: File[], libraryId: string) => Promise<void>;
  };
} | null>(null);

// Provider component
export function MediaProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(mediaReducer, initialState);
  const queryClient = useQueryClient();

  // Queries
  const librariesQuery = useQuery('libraries', libraryApi.getLibraries, {
    onSuccess: (data) => {
      if (data.success && data.data) {
        dispatch({ type: 'SET_LIBRARIES', payload: data.data });
      }
    },
    onError: (error: Error) => {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      toast.error('Failed to load libraries');
    }
  });

  const mediaItemsQuery = useQuery(
    ['mediaItems', state.currentLibrary?.id, state.filters],
    () => mediaApi.getMediaItems({
      libraryId: state.currentLibrary?.id,
      type: state.filters.type,
      search: state.filters.query,
    }),
    {
      enabled: !!state.currentLibrary,
      onSuccess: (data) => {
        if (data.success && data.data) {
          dispatch({ type: 'SET_MEDIA_ITEMS', payload: data.data });
        }
      },
      onError: (error: Error) => {
        dispatch({ type: 'SET_ERROR', payload: error.message });
        toast.error('Failed to load media items');
      }
    }
  );

  // Mutations
  const createLibraryMutation = useMutation(libraryApi.createLibrary, {
    onSuccess: () => {
      queryClient.invalidateQueries('libraries');
      toast.success('Library created successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create library');
    }
  });

  const deleteLibraryMutation = useMutation(libraryApi.deleteLibrary, {
    onSuccess: () => {
      queryClient.invalidateQueries('libraries');
      toast.success('Library deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete library');
    }
  });

  const updateMediaItemMutation = useMutation(
    ({ id, data }: { id: string; data: Partial<MediaItem> }) => 
      mediaApi.updateMediaItem(id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('mediaItems');
        toast.success('Media item updated successfully');
      },
      onError: (error: Error) => {
        toast.error(error.message || 'Failed to update media item');
      }
    }
  );

  const deleteMediaItemMutation = useMutation(mediaApi.deleteMediaItem, {
    onSuccess: () => {
      queryClient.invalidateQueries('mediaItems');
      toast.success('Media item deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete media item');
    }
  });

  const uploadFilesMutation = useMutation(
    ({ files, libraryId }: { files: File[]; libraryId: string }) =>
      mediaApi.uploadFiles(files, libraryId),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('mediaItems');
        toast.success('Files uploaded successfully');
      },
      onError: (error: Error) => {
        toast.error(error.message || 'Failed to upload files');
      }
    }
  );

  const startScanMutation = useMutation(libraryApi.startScan, {
    onSuccess: () => {
      toast.success('Library scan started');
      // Start polling for scan progress
      queryClient.invalidateQueries('mediaItems');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to start library scan');
    }
  });

  // Actions
  const actions = {
    loadLibraries: useCallback(() => {
      librariesQuery.refetch();
    }, [librariesQuery]),

    createLibrary: useCallback(async (data: CreateLibraryDTO) => {
      await createLibraryMutation.mutateAsync(data);
    }, [createLibraryMutation]),

    deleteLibrary: useCallback(async (id: string) => {
      await deleteLibraryMutation.mutateAsync(id);
      // Clear current library if it was deleted
      if (state.currentLibrary?.id === id) {
        dispatch({ type: 'SET_CURRENT_LIBRARY', payload: undefined });
      }
    }, [deleteLibraryMutation, state.currentLibrary?.id]),

    selectLibrary: useCallback((library: Library | undefined) => {
      dispatch({ type: 'SET_CURRENT_LIBRARY', payload: library });
      dispatch({ type: 'CLEAR_SELECTION' });
    }, []),

    startScan: useCallback(async (libraryId: string) => {
      await startScanMutation.mutateAsync(libraryId);
    }, [startScanMutation]),

    loadMediaItems: useCallback((params?: any) => {
      mediaItemsQuery.refetch();
    }, [mediaItemsQuery]),

    selectItem: useCallback((id: string) => {
      dispatch({ type: 'SELECT_ITEM', payload: id });
    }, []),

    deselectItem: useCallback((id: string) => {
      dispatch({ type: 'DESELECT_ITEM', payload: id });
    }, []),

    clearSelection: useCallback(() => {
      dispatch({ type: 'CLEAR_SELECTION' });
    }, []),

    selectAll: useCallback(() => {
      const allIds = state.mediaItems.map(item => item.id);
      dispatch({ type: 'SELECT_ALL', payload: allIds });
    }, [state.mediaItems]),

    setFilters: useCallback((filters: Partial<SearchFilters>) => {
      dispatch({ type: 'SET_FILTERS', payload: filters });
    }, []),

    setGridState: useCallback((gridState: Partial<MediaGridState>) => {
      dispatch({ type: 'SET_GRID_STATE', payload: gridState });
    }, []),

    updateMediaItem: useCallback(async (id: string, data: Partial<MediaItem>) => {
      await updateMediaItemMutation.mutateAsync({ id, data });
    }, [updateMediaItemMutation]),

    deleteMediaItem: useCallback(async (id: string) => {
      await deleteMediaItemMutation.mutateAsync(id);
      // Remove from selection if selected
      if (state.selectedItems.has(id)) {
        dispatch({ type: 'DESELECT_ITEM', payload: id });
      }
    }, [deleteMediaItemMutation, state.selectedItems]),

    uploadFiles: useCallback(async (files: File[], libraryId: string) => {
      await uploadFilesMutation.mutateAsync({ files, libraryId });
    }, [uploadFilesMutation]),
  };

  // Update loading state
  useEffect(() => {
    const isLoading = librariesQuery.isLoading || 
                     mediaItemsQuery.isLoading || 
                     createLibraryMutation.isLoading ||
                     deleteLibraryMutation.isLoading ||
                     updateMediaItemMutation.isLoading ||
                     deleteMediaItemMutation.isLoading ||
                     uploadFilesMutation.isLoading ||
                     startScanMutation.isLoading;
    
    dispatch({ type: 'SET_LOADING', payload: isLoading });
  }, [
    librariesQuery.isLoading,
    mediaItemsQuery.isLoading,
    createLibraryMutation.isLoading,
    deleteLibraryMutation.isLoading,
    updateMediaItemMutation.isLoading,
    deleteMediaItemMutation.isLoading,
    uploadFilesMutation.isLoading,
    startScanMutation.isLoading,
  ]);

  return (
    <MediaContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </MediaContext.Provider>
  );
}

// Custom hook
export function useMedia() {
  const context = useContext(MediaContext);
  if (!context) {
    throw new Error('useMedia must be used within a MediaProvider');
  }
  return context;
}