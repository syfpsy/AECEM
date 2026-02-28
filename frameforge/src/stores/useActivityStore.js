import { create } from 'zustand';
import { activityApi } from '../services/api';

const useActivityStore = create((set, get) => ({
  activities: [],
  loading: false,

  fetchActivities: async (projectId) => {
    set({ loading: true });
    try {
      const activities = await activityApi.list(projectId);
      set({ activities, loading: false });
    } catch (error) {
      set({ loading: false });
    }
  },

  logActivity: async (entry) => {
    await activityApi.log(entry);
    set(state => ({
      activities: [{ ...entry, created_at: new Date().toISOString() }, ...state.activities],
    }));
  },

  getActionLabel: (actionType) => {
    const labels = {
      created_frame: 'created a frame',
      updated_frame: 'updated a frame',
      deleted_frame: 'deleted a frame',
      created_scene: 'created a scene',
      updated_scene: 'updated a scene',
      deleted_scene: 'deleted a scene',
      created_entity: 'added an entity',
      updated_entity: 'updated an entity',
      deleted_entity: 'removed an entity',
      added_comment: 'commented',
      updated_script: 'updated the script',
      exported_project: 'exported the project',
    };
    return labels[actionType] || actionType;
  },
}));

export default useActivityStore;
