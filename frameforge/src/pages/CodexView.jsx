import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { IconPlus } from '@tabler/icons-react';
import useAuthStore from '../stores/useAuthStore';
import useCodexStore from '../stores/useCodexStore';
import useStoryboardStore from '../stores/useStoryboardStore';
import EntityGallery from '../components/codex/EntityGallery';
import EntityEditor from '../components/codex/EntityEditor';
import EntityFilter from '../components/codex/EntityFilter';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { useToast } from '../components/ui/Toast';

export default function CodexView() {
  const { projectId } = useOutletContext();
  const { user } = useAuthStore();
  const {
    entities, selectedEntity, filterType, searchQuery,
    createEntity, updateEntity, deleteEntity,
    selectEntity, setFilterType, setSearchQuery, getFilteredEntities,
  } = useCodexStore();
  const { frames } = useStoryboardStore();
  const { addToast } = useToast();

  const [showEditor, setShowEditor] = useState(false);
  const [editEntity, setEditEntity] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const filteredEntities = getFilteredEntities();

  const handleCreate = async (data) => {
    try {
      await createEntity({ ...data, project_id: projectId, user_id: user.id });
      addToast('Entity created', 'success');
    } catch {
      addToast('Failed to create entity', 'error');
    }
  };

  const handleUpdate = async (data) => {
    try {
      await updateEntity(editEntity.id, data);
      setEditEntity(null);
      addToast('Entity updated', 'success');
    } catch {
      addToast('Failed to update entity', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteEntity(deleteId);
      setDeleteId(null);
      addToast('Entity deleted', 'success');
    } catch {
      addToast('Failed to delete entity', 'error');
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-surface-800 flex items-center justify-between">
        <h2 className="font-semibold text-white text-sm">Codex</h2>
        <div className="flex items-center gap-3">
          <span className="text-xs text-surface-500">{entities.length} entities</span>
          <button
            onClick={() => { setEditEntity(null); setShowEditor(true); }}
            className="px-3 py-1.5 bg-primary-600 hover:bg-primary-500 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1 cursor-pointer border-none"
          >
            <IconPlus size={14} />
            Add Entity
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="px-4 py-3 border-b border-surface-800">
        <EntityFilter
          filterType={filterType}
          searchQuery={searchQuery}
          onFilterChange={setFilterType}
          onSearchChange={setSearchQuery}
        />
      </div>

      {/* Gallery */}
      <div className="flex-1 overflow-y-auto p-4">
        <EntityGallery
          entities={filteredEntities}
          frames={frames}
          selectedEntity={selectedEntity}
          onSelect={selectEntity}
          onEdit={(entity) => { setEditEntity(entity); setShowEditor(true); }}
          onDelete={(id) => setDeleteId(id)}
        />
      </div>

      {/* Entity editor modal */}
      <EntityEditor
        isOpen={showEditor}
        onClose={() => { setShowEditor(false); setEditEntity(null); }}
        onSubmit={editEntity ? handleUpdate : handleCreate}
        entity={editEntity}
      />

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Entity"
        message="Are you sure you want to delete this entity? It will be unlinked from all frames."
      />
    </div>
  );
}
