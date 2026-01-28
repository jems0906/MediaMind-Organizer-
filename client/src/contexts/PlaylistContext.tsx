import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { toast } from 'react-hot-toast';
import { 
  PlaylistContextState, 
  Playlist, 
  CreatePlaylistDTO, 
  PlaylistRecommendation,
  PlaylistEditorState
} from '../types';
import { playlistApi } from '../services/playlistApi';

// Action types
type PlaylistAction =
  | { type: 'SET_PLAYLISTS'; payload: Playlist[] }
  | { type: 'SET_CURRENT_PLAYLIST'; payload: Playlist | undefined }
  | { type: 'SET_RECOMMENDATIONS'; payload: PlaylistRecommendation[] }
  | { type: 'SELECT_PLAYLIST'; payload: string }
  | { type: 'DESELECT_PLAYLIST'; payload: string }
  | { type: 'CLEAR_PLAYLIST_SELECTION' }
  | { type: 'SET_EDITOR_STATE'; payload: Partial<PlaylistEditorState> }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | undefined };

// Initial state
const initialState: PlaylistContextState = {
  playlists: [],
  currentPlaylist: undefined,
  recommendations: [],
  selectedPlaylists: new Set(),
  editorState: {
    isEditing: false,
    selectedItems: new Set()
  },
  isLoading: false,
  error: undefined
};

// Reducer
function playlistReducer(state: PlaylistContextState, action: PlaylistAction): PlaylistContextState {
  switch (action.type) {
    case 'SET_PLAYLISTS':
      return { ...state, playlists: action.payload };
    
    case 'SET_CURRENT_PLAYLIST':
      return { ...state, currentPlaylist: action.payload };
    
    case 'SET_RECOMMENDATIONS':
      return { ...state, recommendations: action.payload };
    
    case 'SELECT_PLAYLIST': {
      const newSelected = new Set(state.selectedPlaylists);
      newSelected.add(action.payload);
      return { ...state, selectedPlaylists: newSelected };
    }
    
    case 'DESELECT_PLAYLIST': {
      const newSelected = new Set(state.selectedPlaylists);
      newSelected.delete(action.payload);
      return { ...state, selectedPlaylists: newSelected };
    }
    
    case 'CLEAR_PLAYLIST_SELECTION':
      return { ...state, selectedPlaylists: new Set() };
    
    case 'SET_EDITOR_STATE':
      return {
        ...state,
        editorState: { ...state.editorState, ...action.payload }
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
const PlaylistContext = createContext<{
  state: PlaylistContextState;
  dispatch: React.Dispatch<PlaylistAction>;
  actions: {
    loadPlaylists: () => void;
    loadRecommendations: () => void;
    createPlaylist: (data: CreatePlaylistDTO) => Promise<void>;
    updatePlaylist: (id: string, data: Partial<CreatePlaylistDTO>) => Promise<void>;
    deletePlaylist: (id: string) => Promise<void>;
    selectPlaylist: (playlist: Playlist | undefined) => void;
    addItemsToPlaylist: (playlistId: string, mediaItemIds: string[]) => Promise<void>;
    removeItemFromPlaylist: (playlistId: string, mediaItemId: string) => Promise<void>;
    reorderPlaylistItems: (playlistId: string, itemId: string, newPosition: number) => Promise<void>;
    refreshSmartPlaylist: (id: string) => Promise<void>;
    setEditorState: (state: Partial<PlaylistEditorState>) => void;
  };
} | null>(null);

// Provider component
export function PlaylistProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(playlistReducer, initialState);
  const queryClient = useQueryClient();

  // Queries
  const playlistsQuery = useQuery('playlists', () => playlistApi.getPlaylists({}), {
    onSuccess: (data) => {
      if (data.success && data.data) {
        dispatch({ type: 'SET_PLAYLISTS', payload: data.data });
      }
    },
    onError: (error: Error) => {
      dispatch({ type: 'SET_ERROR', payload: error.message });
      toast.error('Failed to load playlists');
    }
  });

  const recommendationsQuery = useQuery('playlist-recommendations', playlistApi.getRecommendations, {
    onSuccess: (data) => {
      if (data.success && data.data) {
        dispatch({ type: 'SET_RECOMMENDATIONS', payload: data.data });
      }
    },
    onError: (error: Error) => {
      console.error('Failed to load recommendations:', error);
    }
  });

  // Mutations
  const createPlaylistMutation = useMutation(playlistApi.createPlaylist, {
    onSuccess: () => {
      queryClient.invalidateQueries('playlists');
      toast.success('Playlist created successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create playlist');
    }
  });

  const updatePlaylistMutation = useMutation(
    ({ id, data }: { id: string; data: Partial<CreatePlaylistDTO> }) => 
      playlistApi.updatePlaylist(id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('playlists');
        toast.success('Playlist updated successfully');
      },
      onError: (error: Error) => {
        toast.error(error.message || 'Failed to update playlist');
      }
    }
  );

  const deletePlaylistMutation = useMutation(playlistApi.deletePlaylist, {
    onSuccess: () => {
      queryClient.invalidateQueries('playlists');
      toast.success('Playlist deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete playlist');
    }
  });

  // Actions
  const actions = {
    loadPlaylists: useCallback(() => {
      playlistsQuery.refetch();
    }, [playlistsQuery]),

    loadRecommendations: useCallback(() => {
      recommendationsQuery.refetch();
    }, [recommendationsQuery]),

    createPlaylist: useCallback(async (data: CreatePlaylistDTO) => {
      await createPlaylistMutation.mutateAsync(data);
    }, [createPlaylistMutation]),

    updatePlaylist: useCallback(async (id: string, data: Partial<CreatePlaylistDTO>) => {
      await updatePlaylistMutation.mutateAsync({ id, data });
    }, [updatePlaylistMutation]),

    deletePlaylist: useCallback(async (id: string) => {
      await deletePlaylistMutation.mutateAsync(id);
      if (state.currentPlaylist?.id === id) {
        dispatch({ type: 'SET_CURRENT_PLAYLIST', payload: undefined });
      }
    }, [deletePlaylistMutation, state.currentPlaylist?.id]),

    selectPlaylist: useCallback((playlist: Playlist | undefined) => {
      dispatch({ type: 'SET_CURRENT_PLAYLIST', payload: playlist });
    }, []),

    addItemsToPlaylist: useCallback(async (playlistId: string, mediaItemIds: string[]) => {
      await playlistApi.addItemsToPlaylist(playlistId, mediaItemIds);
      queryClient.invalidateQueries(['playlist', playlistId]);
      toast.success('Items added to playlist');
    }, [queryClient]),

    removeItemFromPlaylist: useCallback(async (playlistId: string, mediaItemId: string) => {
      await playlistApi.removeItemFromPlaylist(playlistId, mediaItemId);
      queryClient.invalidateQueries(['playlist', playlistId]);
      toast.success('Item removed from playlist');
    }, [queryClient]),

    reorderPlaylistItems: useCallback(async (playlistId: string, itemId: string, newPosition: number) => {
      await playlistApi.reorderPlaylistItems(playlistId, itemId, newPosition);
      queryClient.invalidateQueries(['playlist', playlistId]);
    }, [queryClient]),

    refreshSmartPlaylist: useCallback(async (id: string) => {
      await playlistApi.refreshSmartPlaylist(id);
      queryClient.invalidateQueries(['playlist', id]);
      toast.success('Smart playlist refreshed');
    }, [queryClient]),

    setEditorState: useCallback((editorState: Partial<PlaylistEditorState>) => {
      dispatch({ type: 'SET_EDITOR_STATE', payload: editorState });
    }, []),
  };

  // Update loading state
  useEffect(() => {
    const isLoading = playlistsQuery.isLoading ||
                     createPlaylistMutation.isLoading ||
                     updatePlaylistMutation.isLoading ||
                     deletePlaylistMutation.isLoading;
    
    dispatch({ type: 'SET_LOADING', payload: isLoading });
  }, [
    playlistsQuery.isLoading,
    createPlaylistMutation.isLoading,
    updatePlaylistMutation.isLoading,
    deletePlaylistMutation.isLoading,
  ]);

  return (
    <PlaylistContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </PlaylistContext.Provider>
  );
}

// Custom hook
export function usePlaylist() {
  const context = useContext(PlaylistContext);
  if (!context) {
    throw new Error('usePlaylist must be used within a PlaylistProvider');
  }
  return context;
}