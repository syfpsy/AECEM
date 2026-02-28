import { useEffect } from 'react';
import { Outlet, useParams } from 'react-router-dom';
import Sidebar from '../components/ui/Sidebar';
import useProjectStore from '../stores/useProjectStore';
import useStoryboardStore from '../stores/useStoryboardStore';
import useCodexStore from '../stores/useCodexStore';
import { useRealtime } from '../hooks/useRealtime';
import { useCallback } from 'react';

export default function ProjectLayout() {
  const { projectId } = useParams();
  const { fetchProject, currentProject } = useProjectStore();
  const { fetchScenes, fetchFrames } = useStoryboardStore();
  const { fetchEntities } = useCodexStore();

  useEffect(() => {
    if (projectId) {
      fetchProject(projectId);
      fetchScenes(projectId);
      fetchFrames(projectId);
      fetchEntities(projectId);
    }
  }, [projectId]);

  const handleRealtimeUpdate = useCallback((type, payload) => {
    // Refresh data on real-time changes
    if (projectId) {
      if (type === 'scene') fetchScenes(projectId);
      if (type === 'frame') fetchFrames(projectId);
      if (type === 'entity') fetchEntities(projectId);
    }
  }, [projectId]);

  useRealtime(projectId, handleRealtimeUpdate);

  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      <Sidebar />
      <div className="flex-1 overflow-hidden">
        <Outlet context={{ project: currentProject, projectId }} />
      </div>
    </div>
  );
}
