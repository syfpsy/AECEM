import { create } from 'zustand';
import { scenesApi, framesApi } from '../services/api';

const useStoryboardStore = create((set, get) => ({
  scenes: [],
  frames: [],
  selectedFrame: null,
  selectedSceneId: null,
  selectedFrameIds: [],
  loading: false,
  error: null,

  // Scenes
  fetchScenes: async (projectId) => {
    set({ loading: true });
    try {
      const scenes = await scenesApi.list(projectId);
      set({ scenes, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  createScene: async (scene) => {
    try {
      const newScene = await scenesApi.create(scene);
      set(state => ({ scenes: [...state.scenes, newScene] }));
      return newScene;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  updateScene: async (id, updates) => {
    try {
      const updated = await scenesApi.update(id, updates);
      set(state => ({
        scenes: state.scenes.map(s => s.id === id ? updated : s),
      }));
      return updated;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  deleteScene: async (id) => {
    try {
      await scenesApi.delete(id);
      set(state => ({
        scenes: state.scenes.filter(s => s.id !== id),
        frames: state.frames.filter(f => f.scene_id !== id),
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  reorderScenes: async (reordered) => {
    set({ scenes: reordered });
    try {
      await scenesApi.reorder(reordered);
    } catch (error) {
      set({ error: error.message });
    }
  },

  // Frames
  fetchFrames: async (projectId) => {
    try {
      const frames = await framesApi.list(projectId);
      set({ frames });
    } catch (error) {
      set({ error: error.message });
    }
  },

  createFrame: async (frame) => {
    try {
      const newFrame = await framesApi.create(frame);
      set(state => ({ frames: [...state.frames, newFrame] }));
      return newFrame;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  updateFrame: async (id, updates) => {
    try {
      const updated = await framesApi.update(id, updates);
      set(state => ({
        frames: state.frames.map(f => f.id === id ? updated : f),
        selectedFrame: state.selectedFrame?.id === id ? updated : state.selectedFrame,
      }));
      return updated;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  deleteFrame: async (id) => {
    try {
      await framesApi.delete(id);
      set(state => ({
        frames: state.frames.filter(f => f.id !== id),
        selectedFrame: state.selectedFrame?.id === id ? null : state.selectedFrame,
        selectedFrameIds: state.selectedFrameIds.filter(fid => fid !== id),
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  bulkDeleteFrames: async (ids) => {
    try {
      await framesApi.bulkDelete(ids);
      set(state => ({
        frames: state.frames.filter(f => !ids.includes(f.id)),
        selectedFrame: ids.includes(state.selectedFrame?.id) ? null : state.selectedFrame,
        selectedFrameIds: [],
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  duplicateFrame: async (frame) => {
    const sceneFrames = get().frames.filter(f => f.scene_id === frame.scene_id);
    const maxSeq = Math.max(0, ...sceneFrames.map(f => f.sequence_number));
    const newFrame = {
      ...frame,
      id: undefined,
      sequence_number: maxSeq + 1,
      status: 'draft',
      created_at: undefined,
      updated_at: undefined,
    };
    return get().createFrame(newFrame);
  },

  moveFrame: async (frameId, targetSceneId, targetIndex) => {
    const state = get();
    const frame = state.frames.find(f => f.id === frameId);
    if (!frame) return;

    const targetFrames = state.frames
      .filter(f => f.scene_id === targetSceneId && f.id !== frameId)
      .sort((a, b) => a.sequence_number - b.sequence_number);

    targetFrames.splice(targetIndex, 0, { ...frame, scene_id: targetSceneId });

    const updates = targetFrames.map((f, i) => ({
      id: f.id,
      scene_id: targetSceneId,
      sequence_number: i + 1,
    }));

    set(state => ({
      frames: state.frames.map(f => {
        const update = updates.find(u => u.id === f.id);
        return update ? { ...f, ...update } : f;
      }),
    }));

    try {
      await framesApi.reorder(updates);
    } catch (error) {
      set({ error: error.message });
    }
  },

  // Selection
  selectFrame: (frame) => set({ selectedFrame: frame }),
  clearSelection: () => set({ selectedFrame: null, selectedFrameIds: [] }),

  toggleFrameSelection: (frameId) => {
    set(state => ({
      selectedFrameIds: state.selectedFrameIds.includes(frameId)
        ? state.selectedFrameIds.filter(id => id !== frameId)
        : [...state.selectedFrameIds, frameId],
    }));
  },

  selectScene: (sceneId) => set({ selectedSceneId: sceneId }),

  // Get frames for a specific scene
  getSceneFrames: (sceneId) => {
    return get().frames
      .filter(f => f.scene_id === sceneId)
      .sort((a, b) => a.sequence_number - b.sequence_number);
  },

  clearError: () => set({ error: null }),
}));

export default useStoryboardStore;
