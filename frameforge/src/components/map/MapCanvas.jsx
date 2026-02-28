import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import SceneNode from './SceneNode';
import SceneConnection from './SceneConnection';
import { IconPlus, IconTrash, IconZoomIn, IconZoomOut, IconZoomReset } from '@tabler/icons-react';
import { TRANSITION_TYPES } from '../../utils/constants';

export default function MapCanvas({
  scenes,
  connections,
  frames,
  onAddConnection,
  onDeleteConnection,
  selectedConnection,
  onSelectConnection,
}) {
  const containerRef = useRef();
  const [positions, setPositions] = useState({});
  const [selectedScene, setSelectedScene] = useState(null);
  const [connectMode, setConnectMode] = useState(false);
  const [connectFrom, setConnectFrom] = useState(null);
  const [dragInfo, setDragInfo] = useState(null);
  const [zoom, setZoom] = useState(1);

  // Auto-layout on mount
  useEffect(() => {
    const newPositions = {};
    const cols = Math.ceil(Math.sqrt(scenes.length));
    scenes.forEach((scene, i) => {
      const row = Math.floor(i / cols);
      const col = i % cols;
      newPositions[scene.id] = {
        x: 60 + col * 240,
        y: 60 + row * 140,
      };
    });
    setPositions(prev => {
      const merged = { ...newPositions };
      for (const id in prev) {
        if (merged[id]) merged[id] = prev[id];
      }
      return merged;
    });
  }, [scenes.length]);

  const handleDragStart = useCallback((sceneId, e) => {
    if (connectMode) {
      if (!connectFrom) {
        setConnectFrom(sceneId);
      } else if (connectFrom !== sceneId) {
        onAddConnection?.(connectFrom, sceneId, 'cut');
        setConnectFrom(null);
        setConnectMode(false);
      }
      return;
    }

    const startX = e.clientX;
    const startY = e.clientY;
    const startPos = positions[sceneId] || { x: 0, y: 0 };

    const handleMove = (ev) => {
      setPositions(prev => ({
        ...prev,
        [sceneId]: {
          x: startPos.x + (ev.clientX - startX) / zoom,
          y: startPos.y + (ev.clientY - startY) / zoom,
        },
      }));
    };

    const handleUp = () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
  }, [connectMode, connectFrom, positions, zoom, onAddConnection]);

  const getFrameCount = (sceneId) => {
    return frames.filter(f => f.scene_id === sceneId).length;
  };

  return (
    <div className="h-full flex flex-col bg-surface-950">
      {/* Toolbar */}
      <div className="px-4 py-2 border-b border-surface-800 flex items-center gap-2">
        <button
          onClick={() => { setConnectMode(!connectMode); setConnectFrom(null); }}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer border-none flex items-center gap-1.5 ${
            connectMode
              ? 'bg-primary-600 text-white'
              : 'bg-surface-800 text-surface-400 hover:text-white'
          }`}
        >
          <IconPlus size={14} />
          {connectMode ? (connectFrom ? 'Click target scene' : 'Click source scene') : 'Connect Scenes'}
        </button>

        {selectedConnection && (
          <button
            onClick={() => onDeleteConnection?.(selectedConnection)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-600/20 text-red-400 hover:bg-red-600/30 transition-colors cursor-pointer border-none flex items-center gap-1.5"
          >
            <IconTrash size={14} />
            Delete Connection
          </button>
        )}

        <div className="ml-auto flex items-center gap-1">
          <button
            onClick={() => setZoom(z => Math.max(0.3, z - 0.1))}
            className="p-1.5 text-surface-400 hover:text-white bg-surface-800 rounded border-none cursor-pointer"
          >
            <IconZoomOut size={14} />
          </button>
          <span className="text-xs text-surface-500 w-10 text-center">{Math.round(zoom * 100)}%</span>
          <button
            onClick={() => setZoom(z => Math.min(2, z + 0.1))}
            className="p-1.5 text-surface-400 hover:text-white bg-surface-800 rounded border-none cursor-pointer"
          >
            <IconZoomIn size={14} />
          </button>
          <button
            onClick={() => setZoom(1)}
            className="p-1.5 text-surface-400 hover:text-white bg-surface-800 rounded border-none cursor-pointer"
          >
            <IconZoomReset size={14} />
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 overflow-auto relative">
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: '0 0',
            minWidth: '200%',
            minHeight: '200%',
            position: 'relative',
          }}
        >
          {/* SVG connections layer */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 0 }}
          >
            <defs>
              <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                <path d="M 0 0 L 8 3 L 0 6 Z" fill="#475569" />
              </marker>
            </defs>
            {connections.map(conn => {
              const fromPos = positions[conn.from_scene_id];
              const toPos = positions[conn.to_scene_id];
              return (
                <SceneConnection
                  key={conn.id}
                  from={fromPos}
                  to={toPos}
                  transition={conn.transition_type}
                  selected={selectedConnection === conn.id}
                  onClick={() => onSelectConnection?.(conn.id)}
                />
              );
            })}
          </svg>

          {/* Scene nodes */}
          {scenes.map(scene => (
            <SceneNode
              key={scene.id}
              scene={scene}
              position={positions[scene.id] || { x: 0, y: 0 }}
              selected={selectedScene?.id === scene.id || connectFrom === scene.id}
              frameCount={getFrameCount(scene.id)}
              onSelect={setSelectedScene}
              onDragStart={handleDragStart}
            />
          ))}

          {scenes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-surface-500 text-sm">
              Add scenes to visualize your story flow
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
