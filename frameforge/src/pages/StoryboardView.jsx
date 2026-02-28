import { useState, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { IconPlus, IconLayoutBoard, IconList } from '@tabler/icons-react';
import useAuthStore from '../stores/useAuthStore';
import useStoryboardStore from '../stores/useStoryboardStore';
import SceneColumn from '../components/storyboard/SceneColumn';
import FrameEditor from '../components/storyboard/FrameEditor';
import FrameCanvas from '../components/storyboard/FrameCanvas';
import SequenceView from '../components/storyboard/SequenceView';
import BulkActions from '../components/storyboard/BulkActions';
import Modal from '../components/ui/Modal';
import { useToast } from '../components/ui/Toast';

export default function StoryboardView() {
  const { project, projectId } = useOutletContext();
  const { user } = useAuthStore();
  const {
    scenes, frames, selectedFrame, selectedFrameIds,
    createScene, updateScene, deleteScene,
    createFrame, updateFrame, deleteFrame, duplicateFrame, moveFrame,
    bulkDeleteFrames, selectFrame, toggleFrameSelection, clearSelection,
    getSceneFrames,
  } = useStoryboardStore();
  const { addToast } = useToast();

  const [viewMode, setViewMode] = useState('kanban'); // kanban | sequence
  const [showCanvas, setShowCanvas] = useState(false);
  const [canvasFrame, setCanvasFrame] = useState(null);
  const [showNewScene, setShowNewScene] = useState(false);
  const [newSceneTitle, setNewSceneTitle] = useState('');
  const [editingScene, setEditingScene] = useState(null);
  const [editSceneTitle, setEditSceneTitle] = useState('');
  const [dragFrame, setDragFrame] = useState(null);

  const sortedScenes = [...scenes].sort((a, b) => a.sequence_number - b.sequence_number);

  const handleAddScene = async () => {
    if (!newSceneTitle.trim()) return;
    try {
      await createScene({
        project_id: projectId,
        user_id: user.id,
        title: newSceneTitle.trim(),
        sequence_number: scenes.length + 1,
      });
      setNewSceneTitle('');
      setShowNewScene(false);
      addToast('Scene created', 'success');
    } catch {
      addToast('Failed to create scene', 'error');
    }
  };

  const handleEditScene = async () => {
    if (!editSceneTitle.trim() || !editingScene) return;
    try {
      await updateScene(editingScene.id, { title: editSceneTitle.trim() });
      setEditingScene(null);
      addToast('Scene updated', 'success');
    } catch {
      addToast('Failed to update scene', 'error');
    }
  };

  const handleAddFrame = async (sceneId) => {
    const sceneFrames = frames.filter(f => f.scene_id === sceneId);
    const maxSeq = Math.max(0, ...sceneFrames.map(f => f.sequence_number));
    try {
      const newFrame = await createFrame({
        project_id: projectId,
        scene_id: sceneId,
        user_id: user.id,
        sequence_number: maxSeq + 1,
        duration_ms: 3000,
      });
      selectFrame(newFrame);
    } catch {
      addToast('Failed to create frame', 'error');
    }
  };

  const handleOpenCanvas = (frame) => {
    setCanvasFrame(frame);
    setShowCanvas(true);
  };

  const handleSaveSketch = async (sketchData) => {
    try {
      await updateFrame(canvasFrame.id, { sketch_data: sketchData });
      setShowCanvas(false);
      setCanvasFrame(null);
      addToast('Sketch saved', 'success');
    } catch {
      addToast('Failed to save sketch', 'error');
    }
  };

  const handleStatusChange = async (frameId, status) => {
    try {
      await updateFrame(frameId, { status });
    } catch {
      addToast('Failed to update status', 'error');
    }
  };

  const handleDrop = useCallback((targetSceneId) => {
    if (dragFrame && dragFrame.scene_id !== targetSceneId) {
      const targetFrames = frames.filter(f => f.scene_id === targetSceneId);
      moveFrame(dragFrame.id, targetSceneId, targetFrames.length);
    }
    setDragFrame(null);
  }, [dragFrame, frames, moveFrame]);

  const handleBulkDelete = async () => {
    try {
      await bulkDeleteFrames(selectedFrameIds);
      addToast(`${selectedFrameIds.length} frames deleted`, 'success');
    } catch {
      addToast('Failed to delete frames', 'error');
    }
  };

  const handleBulkStatusChange = async (status) => {
    try {
      for (const id of selectedFrameIds) {
        await updateFrame(id, { status });
      }
      clearSelection();
      addToast('Status updated', 'success');
    } catch {
      addToast('Failed to update status', 'error');
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="px-4 py-2.5 border-b border-surface-800 flex items-center gap-3">
        <h2 className="font-semibold text-white text-sm">{project?.title || 'Storyboard'}</h2>

        <div className="flex items-center gap-1 ml-4 bg-surface-800 rounded-lg p-0.5">
          <button
            onClick={() => setViewMode('kanban')}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer border-none ${
              viewMode === 'kanban' ? 'bg-surface-700 text-white' : 'text-surface-400 hover:text-white'
            }`}
          >
            <IconLayoutBoard size={14} className="inline mr-1" />
            Board
          </button>
          <button
            onClick={() => setViewMode('sequence')}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer border-none ${
              viewMode === 'sequence' ? 'bg-surface-700 text-white' : 'text-surface-400 hover:text-white'
            }`}
          >
            <IconList size={14} className="inline mr-1" />
            Sequence
          </button>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-surface-500">
            {scenes.length} scenes &middot; {frames.length} frames
          </span>
          <button
            onClick={() => setShowNewScene(true)}
            className="px-3 py-1.5 bg-primary-600 hover:bg-primary-500 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1 cursor-pointer border-none"
          >
            <IconPlus size={14} />
            Scene
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex overflow-hidden">
        {viewMode === 'kanban' ? (
          <div className="flex-1 flex overflow-x-auto p-4 gap-4">
            {sortedScenes.map(scene => (
              <SceneColumn
                key={scene.id}
                scene={scene}
                frames={getSceneFrames(scene.id)}
                selectedFrame={selectedFrame}
                selectedFrameIds={selectedFrameIds}
                onSelectFrame={selectFrame}
                onToggleFrameSelect={toggleFrameSelection}
                onEditFrame={handleOpenCanvas}
                onDuplicateFrame={(f) => duplicateFrame(f)}
                onDeleteFrame={(id) => deleteFrame(id)}
                onStatusChange={handleStatusChange}
                onAddFrame={handleAddFrame}
                onEditScene={(s) => { setEditingScene(s); setEditSceneTitle(s.title); }}
                onDeleteScene={(id) => deleteScene(id)}
                onDragStart={setDragFrame}
                onDragOver={() => {}}
                onDrop={handleDrop}
              />
            ))}

            {sortedScenes.length === 0 && (
              <div className="flex-1 flex items-center justify-center text-surface-500">
                <div className="text-center">
                  <p className="text-lg mb-2">No scenes yet</p>
                  <button
                    onClick={() => setShowNewScene(true)}
                    className="text-primary-400 hover:text-primary-300 text-sm bg-transparent border-none cursor-pointer"
                  >
                    Create your first scene
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 overflow-hidden">
            <SequenceView
              frames={frames}
              scenes={sortedScenes}
              selectedFrame={selectedFrame}
              onSelectFrame={selectFrame}
              onEditFrame={handleOpenCanvas}
            />
          </div>
        )}

        {/* Frame editor sidebar */}
        {selectedFrame && viewMode === 'kanban' && (
          <FrameEditor
            frame={selectedFrame}
            onUpdate={updateFrame}
            onOpenCanvas={handleOpenCanvas}
            onClose={() => selectFrame(null)}
          />
        )}
      </div>

      {/* Bulk actions */}
      <AnimatePresence>
        <BulkActions
          count={selectedFrameIds.length}
          onDelete={handleBulkDelete}
          onDuplicate={() => {
            selectedFrameIds.forEach(id => {
              const frame = frames.find(f => f.id === id);
              if (frame) duplicateFrame(frame);
            });
            clearSelection();
          }}
          onStatusChange={handleBulkStatusChange}
          onClear={clearSelection}
        />
      </AnimatePresence>

      {/* Canvas overlay */}
      {showCanvas && canvasFrame && (
        <FrameCanvas
          frame={canvasFrame}
          onSave={handleSaveSketch}
          onClose={() => { setShowCanvas(false); setCanvasFrame(null); }}
        />
      )}

      {/* New scene modal */}
      <Modal isOpen={showNewScene} onClose={() => setShowNewScene(false)} title="New Scene" size="sm">
        <form onSubmit={(e) => { e.preventDefault(); handleAddScene(); }} className="space-y-4">
          <input
            type="text"
            value={newSceneTitle}
            onChange={(e) => setNewSceneTitle(e.target.value)}
            placeholder="Scene title"
            autoFocus
            className="w-full px-3 py-2.5 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
          />
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowNewScene(false)}
              className="px-4 py-2 bg-surface-700 hover:bg-surface-600 text-white rounded-lg text-sm transition-colors cursor-pointer border-none"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer border-none"
            >
              Create
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit scene modal */}
      <Modal isOpen={!!editingScene} onClose={() => setEditingScene(null)} title="Edit Scene" size="sm">
        <form onSubmit={(e) => { e.preventDefault(); handleEditScene(); }} className="space-y-4">
          <input
            type="text"
            value={editSceneTitle}
            onChange={(e) => setEditSceneTitle(e.target.value)}
            placeholder="Scene title"
            autoFocus
            className="w-full px-3 py-2.5 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
          />
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditingScene(null)}
              className="px-4 py-2 bg-surface-700 hover:bg-surface-600 text-white rounded-lg text-sm transition-colors cursor-pointer border-none"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer border-none"
            >
              Save
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
