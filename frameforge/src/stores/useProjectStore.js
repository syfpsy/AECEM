import { create } from 'zustand';
import { projectsApi } from '../services/api';

const useProjectStore = create((set, get) => ({
  projects: [],
  currentProject: null,
  loading: false,
  error: null,

  fetchProjects: async (userId) => {
    set({ loading: true, error: null });
    try {
      const projects = await projectsApi.list(userId);
      set({ projects, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  fetchProject: async (id) => {
    set({ loading: true, error: null });
    try {
      const project = await projectsApi.get(id);
      set({ currentProject: project, loading: false });
      return project;
    } catch (error) {
      set({ error: error.message, loading: false });
      return null;
    }
  },

  createProject: async (project) => {
    try {
      const newProject = await projectsApi.create(project);
      set(state => ({ projects: [newProject, ...state.projects] }));
      return newProject;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  updateProject: async (id, updates) => {
    try {
      const updated = await projectsApi.update(id, updates);
      set(state => ({
        projects: state.projects.map(p => p.id === id ? updated : p),
        currentProject: state.currentProject?.id === id ? updated : state.currentProject,
      }));
      return updated;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  deleteProject: async (id) => {
    try {
      await projectsApi.delete(id);
      set(state => ({
        projects: state.projects.filter(p => p.id !== id),
        currentProject: state.currentProject?.id === id ? null : state.currentProject,
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  setCurrentProject: (project) => set({ currentProject: project }),
  clearError: () => set({ error: null }),
}));

export default useProjectStore;
