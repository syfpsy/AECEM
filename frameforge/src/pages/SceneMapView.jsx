import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import MapCanvas from '../components/map/MapCanvas';
import useStoryboardStore from '../stores/useStoryboardStore';
import { connectionsApi } from '../services/api';
import { useToast } from '../components/ui/Toast';

export default function SceneMapView() {
  const { projectId } = useOutletContext();
  const { scenes, frames } = useStoryboardStore();
  const { addToast } = useToast();

  const [connections, setConnections] = useState([]);
  const [selectedConnection, setSelectedConnection] = useState(null);

  useEffect(() => {
    if (projectId) {
      loadConnections();
    }
  }, [projectId]);

  const loadConnections = async () => {
    try {
      const data = await connectionsApi.list(projectId);
      setConnections(data);
    } catch {
      // Connections may not exist yet
    }
  };

  const handleAddConnection = async (fromSceneId, toSceneId, transitionType) => {
    try {
      const conn = await connectionsApi.create({
        project_id: projectId,
        from_scene_id: fromSceneId,
        to_scene_id: toSceneId,
        transition_type: transitionType,
      });
      setConnections(prev => [...prev, conn]);
      addToast('Connection created', 'success');
    } catch {
      addToast('Failed to create connection', 'error');
    }
  };

  const handleDeleteConnection = async (connId) => {
    try {
      await connectionsApi.delete(connId);
      setConnections(prev => prev.filter(c => c.id !== connId));
      setSelectedConnection(null);
      addToast('Connection deleted', 'success');
    } catch {
      addToast('Failed to delete connection', 'error');
    }
  };

  return (
    <div className="h-full">
      <MapCanvas
        scenes={scenes}
        connections={connections}
        frames={frames}
        onAddConnection={handleAddConnection}
        onDeleteConnection={handleDeleteConnection}
        selectedConnection={selectedConnection}
        onSelectConnection={setSelectedConnection}
      />
    </div>
  );
}
