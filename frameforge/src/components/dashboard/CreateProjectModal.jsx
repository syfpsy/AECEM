import { useState } from 'react';
import Modal from '../ui/Modal';
import { ASPECT_RATIOS, FPS_OPTIONS } from '../../data/aspectRatios';

export default function CreateProjectModal({ isOpen, onClose, onSubmit, initialData = null }) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [fps, setFps] = useState(initialData?.fps || 24);
  const [aspectRatio, setAspectRatio] = useState(initialData?.aspect_ratio || '16:9');
  const [error, setError] = useState('');

  const isEditing = !!initialData;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    onSubmit({ title: title.trim(), description: description.trim(), fps, aspect_ratio: aspectRatio });
    setTitle('');
    setDescription('');
    setFps(24);
    setAspectRatio('16:9');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Edit Project' : 'New Project'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-600/20 border border-red-600/50 text-red-300 px-3 py-2 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-surface-300 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => { setTitle(e.target.value); setError(''); }}
            placeholder="My Storyboard"
            autoFocus
            className="w-full px-3 py-2.5 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-surface-300 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief description..."
            rows={3}
            className="w-full px-3 py-2.5 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1">FPS</label>
            <select
              value={fps}
              onChange={(e) => setFps(Number(e.target.value))}
              className="w-full px-3 py-2.5 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
            >
              {FPS_OPTIONS.map(f => (
                <option key={f} value={f}>{f} fps</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1">Aspect Ratio</label>
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              className="w-full px-3 py-2.5 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
            >
              {ASPECT_RATIOS.map(ar => (
                <option key={ar.value} value={ar.value}>{ar.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-surface-700 hover:bg-surface-600 text-white rounded-lg text-sm transition-colors cursor-pointer border-none"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer border-none"
          >
            {isEditing ? 'Save Changes' : 'Create Project'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
