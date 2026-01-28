import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { toast } from 'react-hot-toast';
import { TagContextState, Tag, CreateTagDTO, TagStats } from '../types';
import api from '../services/mediaApi';

// Tag API functions
const tagApi = {
  getTags: async (includeCount = false) => {
    const response = await api.get('/tags', { params: { includeCount } });
    return response;
  },
  createTag: async (data: CreateTagDTO) => {
    const response = await api.post('/tags', data);
    return response;
  },
  updateTag: async (id: string, data: Partial<CreateTagDTO>) => {
    const response = await api.put(`/tags/${id}`, data);
    return response;
  },
  deleteTag: async (id: string) => {
    const response = await api.delete(`/tags/${id}`);
    return response;
  },
  getPopularTags: async (limit = 10) => {
    const response = await api.get('/tags/popular/list', { params: { limit } });
    return response;
  },
  getTagStats: async () => {
    const response = await api.get('/tags/stats/summary');
    return response;
  },
  searchTags: async (query: string, limit = 20) => {
    const response = await api.get('/tags/search/query', { params: { q: query, limit } });
    return response;
  },
  addTagToMediaItem: async (tagId: string, mediaItemId: string) => {
    const response = await api.post(`/tags/${tagId}/media/${mediaItemId}`);
    return response;
  },
  removeTagFromMediaItem: async (tagId: string, mediaItemId: string) => {
    const response = await api.delete(`/tags/${tagId}/media/${mediaItemId}`);
    return response;
  },
  batchAddTags: async (mediaItemIds: string[], tagIds: string[]) => {
    const response = await api.post('/tags/batch/add', { mediaItemIds, tagIds });
    return response;
  },
};

// Action types
type TagAction =
  | { type: 'SET_TAGS'; payload: Tag[] }
  | { type: 'SET_POPULAR_TAGS'; payload: Tag[] }
  | { type: 'SET_STATS'; payload: TagStats }
  | { type: 'SELECT_TAG'; payload: string }
  | { type: 'DESELECT_TAG'; payload: string }
  | { type: 'CLEAR_TAG_SELECTION' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | undefined };

// Initial state
const initialState: TagContextState = {
  tags: [],
  popularTags: [],
  selectedTags: new Set(),
  stats: {
    totalTags: 0,
    totalTaggedItems: 0,
    averageTagsPerItem: 0,
    mostUsedTag: null
  },
  isLoading: false,
  error: undefined
};

// Reducer
function tagReducer(state: TagContextState, action: TagAction): TagContextState {
  switch (action.type) {
    case 'SET_TAGS':
      return { ...state, tags: action.payload };
    
    case 'SET_POPULAR_TAGS':
      return { ...state, popularTags: action.payload };
    
    case 'SET_STATS':
      return { ...state, stats: action.payload };
    
    case 'SELECT_TAG': {
      const newSelected = new Set(state.selectedTags);
      newSelected.add(action.payload);
      return { ...state, selectedTags: newSelected };
    }
    
    case 'DESELECT_TAG': {
      const newSelected = new Set(state.selectedTags);
      newSelected.delete(action.payload);
      return { ...state, selectedTags: newSelected };
    }
    
    case 'CLEAR_TAG_SELECTION':
      return { ...state, selectedTags: new Set() };
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    default:
      return state;
  }
}

// Context
const TagContext = createContext<{
  state: TagContextState;
  dispatch: React.Dispatch<TagAction>;
  actions: {
    loadTags: () => void;
    loadPopularTags: () => void;
    loadStats: () => void;
    createTag: (data: CreateTagDTO) => Promise<void>;
    updateTag: (id: string, data: Partial<CreateTagDTO>) => Promise<void>;
    deleteTag: (id: string) => Promise<void>;
    searchTags: (query: string) => Promise<Tag[]>;
    addTagToMediaItem: (tagId: string, mediaItemId: string) => Promise<void>;
    removeTagFromMediaItem: (tagId: string, mediaItemId: string) => Promise<void>;
    batchAddTags: (mediaItemIds: string[], tagIds: string[]) => Promise<void>;
    selectTag: (id: string) => void;
    deselectTag: (id: string) => void;
    clearSelection: () => void;
  };
} | null>(null);

// Provider component
export function TagProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(tagReducer, initialState);
  const queryClient = useQueryClient();

  // Queries
  const tagsQuery = useQuery('tags', () => tagApi.getTags(true), {
    onSuccess: (data) => {
      if (data && data.data) {
        dispatch({ type: 'SET_TAGS', payload: data.data });
      }
    },
    onError: (error: Error) => {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    }
  });

  const popularTagsQuery = useQuery('popular-tags', () => tagApi.getPopularTags(), {
    onSuccess: (data) => {
      if (data && data.data) {
        dispatch({ type: 'SET_POPULAR_TAGS', payload: data.data });
      }
    }
  });

  const statsQuery = useQuery('tag-stats', tagApi.getTagStats, {
    onSuccess: (data) => {
      if (data && data.data) {
        dispatch({ type: 'SET_STATS', payload: data.data });
      }
    }
  });

  // Mutations
  const createTagMutation = useMutation(tagApi.createTag, {
    onSuccess: () => {
      queryClient.invalidateQueries('tags');
      queryClient.invalidateQueries('tag-stats');
      toast.success('Tag created successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to create tag');
    }
  });

  const updateTagMutation = useMutation(
    ({ id, data }: { id: string; data: Partial<CreateTagDTO> }) => 
      tagApi.updateTag(id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('tags');
        toast.success('Tag updated successfully');
      },
      onError: (error: Error) => {
        toast.error(error.message || 'Failed to update tag');
      }
    }
  );

  const deleteTagMutation = useMutation(tagApi.deleteTag, {
    onSuccess: () => {
      queryClient.invalidateQueries('tags');
      queryClient.invalidateQueries('tag-stats');
      toast.success('Tag deleted successfully');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete tag');
    }
  });

  // Actions
  const actions = {
    loadTags: useCallback(() => {
      tagsQuery.refetch();
    }, [tagsQuery]),

    loadPopularTags: useCallback(() => {
      popularTagsQuery.refetch();
    }, [popularTagsQuery]),

    loadStats: useCallback(() => {
      statsQuery.refetch();
    }, [statsQuery]),

    createTag: useCallback(async (data: CreateTagDTO) => {
      await createTagMutation.mutateAsync(data);
    }, [createTagMutation]),

    updateTag: useCallback(async (id: string, data: Partial<CreateTagDTO>) => {
      await updateTagMutation.mutateAsync({ id, data });
    }, [updateTagMutation]),

    deleteTag: useCallback(async (id: string) => {
      await deleteTagMutation.mutateAsync(id);
      if (state.selectedTags.has(id)) {
        dispatch({ type: 'DESELECT_TAG', payload: id });
      }
    }, [deleteTagMutation, state.selectedTags]),

    searchTags: useCallback(async (query: string): Promise<Tag[]> => {
      const response = await tagApi.searchTags(query);
      return response && response.data ? response.data : [];
    }, []),

    addTagToMediaItem: useCallback(async (tagId: string, mediaItemId: string) => {
      await tagApi.addTagToMediaItem(tagId, mediaItemId);
      queryClient.invalidateQueries('mediaItems');
      toast.success('Tag added');
    }, [queryClient]),

    removeTagFromMediaItem: useCallback(async (tagId: string, mediaItemId: string) => {
      await tagApi.removeTagFromMediaItem(tagId, mediaItemId);
      queryClient.invalidateQueries('mediaItems');
      toast.success('Tag removed');
    }, [queryClient]),

    batchAddTags: useCallback(async (mediaItemIds: string[], tagIds: string[]) => {
      await tagApi.batchAddTags(mediaItemIds, tagIds);
      queryClient.invalidateQueries('mediaItems');
      toast.success('Tags added to selected items');
    }, [queryClient]),

    selectTag: useCallback((id: string) => {
      dispatch({ type: 'SELECT_TAG', payload: id });
    }, []),

    deselectTag: useCallback((id: string) => {
      dispatch({ type: 'DESELECT_TAG', payload: id });
    }, []),

    clearSelection: useCallback(() => {
      dispatch({ type: 'CLEAR_TAG_SELECTION' });
    }, []),
  };

  // Update loading state
  useEffect(() => {
    const isLoading = tagsQuery.isLoading ||
                     createTagMutation.isLoading ||
                     updateTagMutation.isLoading ||
                     deleteTagMutation.isLoading;
    
    dispatch({ type: 'SET_LOADING', payload: isLoading });
  }, [
    tagsQuery.isLoading,
    createTagMutation.isLoading,
    updateTagMutation.isLoading,
    deleteTagMutation.isLoading,
  ]);

  return (
    <TagContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </TagContext.Provider>
  );
}

// Custom hook
export function useTag() {
  const context = useContext(TagContext);
  if (!context) {
    throw new Error('useTag must be used within a TagProvider');
  }
  return context;
}