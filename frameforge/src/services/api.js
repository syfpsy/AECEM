import { supabase } from './supabase';

// Projects
export const projectsApi = {
  async list(userId) {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async get(id) {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async create(project) {
    const { data, error } = await supabase
      .from('projects')
      .insert(project)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, updates) {
    const { data, error } = await supabase
      .from('projects')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },
};

// Scenes
export const scenesApi = {
  async list(projectId) {
    const { data, error } = await supabase
      .from('scenes')
      .select('*')
      .eq('project_id', projectId)
      .order('sequence_number');
    if (error) throw error;
    return data;
  },

  async create(scene) {
    const { data, error } = await supabase
      .from('scenes')
      .insert(scene)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, updates) {
    const { data, error } = await supabase
      .from('scenes')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from('scenes')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  async reorder(scenes) {
    const updates = scenes.map((s, i) => ({
      id: s.id,
      sequence_number: i + 1,
      updated_at: new Date().toISOString(),
    }));
    for (const update of updates) {
      const { error } = await supabase
        .from('scenes')
        .update({ sequence_number: update.sequence_number, updated_at: update.updated_at })
        .eq('id', update.id);
      if (error) throw error;
    }
  },
};

// Frames
export const framesApi = {
  async list(projectId) {
    const { data, error } = await supabase
      .from('frames')
      .select('*')
      .eq('project_id', projectId)
      .order('sequence_number');
    if (error) throw error;
    return data;
  },

  async listByScene(sceneId) {
    const { data, error } = await supabase
      .from('frames')
      .select('*')
      .eq('scene_id', sceneId)
      .order('sequence_number');
    if (error) throw error;
    return data;
  },

  async create(frame) {
    const { data, error } = await supabase
      .from('frames')
      .insert(frame)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, updates) {
    const { data, error } = await supabase
      .from('frames')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from('frames')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  async bulkDelete(ids) {
    const { error } = await supabase
      .from('frames')
      .delete()
      .in('id', ids);
    if (error) throw error;
  },

  async reorder(frames) {
    for (const frame of frames) {
      const { error } = await supabase
        .from('frames')
        .update({
          sequence_number: frame.sequence_number,
          scene_id: frame.scene_id,
          updated_at: new Date().toISOString(),
        })
        .eq('id', frame.id);
      if (error) throw error;
    }
  },
};

// Entities (Codex)
export const entitiesApi = {
  async list(projectId) {
    const { data, error } = await supabase
      .from('entities')
      .select('*')
      .eq('project_id', projectId)
      .order('name');
    if (error) throw error;
    return data;
  },

  async create(entity) {
    const { data, error } = await supabase
      .from('entities')
      .insert(entity)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, updates) {
    const { data, error } = await supabase
      .from('entities')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from('entities')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },
};

// Comments
export const commentsApi = {
  async list(frameId) {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('frame_id', frameId)
      .order('created_at');
    if (error) throw error;
    return data;
  },

  async create(comment) {
    const { data, error } = await supabase
      .from('comments')
      .insert(comment)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, content) {
    const { data, error } = await supabase
      .from('comments')
      .update({ content, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },
};

// Scene Connections
export const connectionsApi = {
  async list(projectId) {
    const { data, error } = await supabase
      .from('scene_connections')
      .select('*')
      .eq('project_id', projectId);
    if (error) throw error;
    return data;
  },

  async create(connection) {
    const { data, error } = await supabase
      .from('scene_connections')
      .insert(connection)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from('scene_connections')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },
};

// Activity Log
export const activityApi = {
  async list(projectId, limit = 50) {
    const { data, error } = await supabase
      .from('activity_log')
      .select('*')
      .eq('project_id', projectId)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw error;
    return data;
  },

  async log(entry) {
    const { error } = await supabase
      .from('activity_log')
      .insert(entry);
    if (error) console.error('Failed to log activity:', error);
  },
};
