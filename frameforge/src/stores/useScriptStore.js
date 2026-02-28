import { create } from 'zustand';
import { scenesApi } from '../services/api';

const useScriptStore = create((set, get) => ({
  activeSceneId: null,
  saving: false,
  lastSaved: null,

  setActiveScene: (sceneId) => set({ activeSceneId: sceneId }),

  saveScript: async (sceneId, content) => {
    set({ saving: true });
    try {
      await scenesApi.update(sceneId, { script_content: content });
      set({ saving: false, lastSaved: new Date() });
    } catch (error) {
      set({ saving: false });
      console.error('Failed to save script:', error);
    }
  },
}));

export default useScriptStore;
