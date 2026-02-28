import { useEffect } from 'react';
import { supabase } from '../services/supabase';

export function useRealtime(projectId, onUpdate) {
  useEffect(() => {
    if (!projectId) return;

    const channel = supabase
      .channel(`project:${projectId}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'frames',
        filter: `project_id=eq.${projectId}`,
      }, (payload) => {
        onUpdate('frame', payload);
      })
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'scenes',
        filter: `project_id=eq.${projectId}`,
      }, (payload) => {
        onUpdate('scene', payload);
      })
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'entities',
        filter: `project_id=eq.${projectId}`,
      }, (payload) => {
        onUpdate('entity', payload);
      })
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'comments',
      }, (payload) => {
        onUpdate('comment', payload);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [projectId, onUpdate]);
}
