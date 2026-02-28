import { create } from 'zustand';
import { entitiesApi } from '../services/api';

const useCodexStore = create((set, get) => ({
  entities: [],
  selectedEntity: null,
  filterType: null,
  searchQuery: '',
  loading: false,
  error: null,

  fetchEntities: async (projectId) => {
    set({ loading: true });
    try {
      const entities = await entitiesApi.list(projectId);
      set({ entities, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  createEntity: async (entity) => {
    try {
      const newEntity = await entitiesApi.create(entity);
      set(state => ({ entities: [...state.entities, newEntity] }));
      return newEntity;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  updateEntity: async (id, updates) => {
    try {
      const updated = await entitiesApi.update(id, updates);
      set(state => ({
        entities: state.entities.map(e => e.id === id ? updated : e),
        selectedEntity: state.selectedEntity?.id === id ? updated : state.selectedEntity,
      }));
      return updated;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  deleteEntity: async (id) => {
    try {
      await entitiesApi.delete(id);
      set(state => ({
        entities: state.entities.filter(e => e.id !== id),
        selectedEntity: state.selectedEntity?.id === id ? null : state.selectedEntity,
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  selectEntity: (entity) => set({ selectedEntity: entity }),
  setFilterType: (type) => set({ filterType: type }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  getFilteredEntities: () => {
    const { entities, filterType, searchQuery } = get();
    return entities.filter(e => {
      if (filterType && e.entity_type !== filterType) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return e.name.toLowerCase().includes(q) ||
          e.description?.toLowerCase().includes(q);
      }
      return true;
    });
  },

  getEntitiesByType: (type) => {
    return get().entities.filter(e => e.entity_type === type);
  },

  getEntityUsageCount: (entityId, frames) => {
    return frames.filter(f => f.entities?.includes(entityId)).length;
  },

  clearError: () => set({ error: null }),
}));

export default useCodexStore;
