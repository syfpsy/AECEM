import { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import { ENTITY_TYPES, ENTITY_TYPE_LIST } from '../../data/entityTypes';
import { IconPlus, IconX } from '@tabler/icons-react';

export default function EntityEditor({ isOpen, onClose, onSubmit, entity = null }) {
  const [name, setName] = useState('');
  const [entityType, setEntityType] = useState('character');
  const [description, setDescription] = useState('');
  const [appearanceNotes, setAppearanceNotes] = useState('');
  const [colorPalette, setColorPalette] = useState([]);
  const [newColor, setNewColor] = useState('#3b82f6');
  const [error, setError] = useState('');

  useEffect(() => {
    if (entity) {
      setName(entity.name || '');
      setEntityType(entity.entity_type || 'character');
      setDescription(entity.description || '');
      setAppearanceNotes(entity.appearance_notes || '');
      setColorPalette(entity.metadata?.color_palette || []);
    } else {
      setName('');
      setEntityType('character');
      setDescription('');
      setAppearanceNotes('');
      setColorPalette([]);
    }
    setError('');
  }, [entity, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Name is required');
      return;
    }

    const data = {
      name: name.trim(),
      entity_type: entityType,
      description: description.trim(),
      appearance_notes: appearanceNotes.trim(),
      metadata: {
        color_palette: colorPalette,
      },
    };

    onSubmit(data);
    onClose();
  };

  const addColor = () => {
    if (colorPalette.length < 8) {
      setColorPalette([...colorPalette, newColor]);
    }
  };

  const removeColor = (index) => {
    setColorPalette(colorPalette.filter((_, i) => i !== index));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={entity ? 'Edit Entity' : 'New Entity'} size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-600/20 border border-red-600/50 text-red-300 px-3 py-2 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              placeholder="Entity name"
              autoFocus
              className="w-full px-3 py-2.5 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1">Type</label>
            <select
              value={entityType}
              onChange={(e) => setEntityType(e.target.value)}
              className="w-full px-3 py-2.5 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
            >
              {ENTITY_TYPE_LIST.map(type => (
                <option key={type} value={type}>{ENTITY_TYPES[type].label}</option>
              ))}
            </select>
          </div>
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

        <div>
          <label className="block text-sm font-medium text-surface-300 mb-1">
            {entityType === 'character' ? 'Appearance Notes' :
             entityType === 'environment' ? 'Lighting Notes' :
             entityType === 'prop' ? 'Scale & Details' :
             'Effect Notes'}
          </label>
          <textarea
            value={appearanceNotes}
            onChange={(e) => setAppearanceNotes(e.target.value)}
            placeholder="Visual details..."
            rows={3}
            className="w-full px-3 py-2.5 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors resize-none"
          />
        </div>

        {/* Color palette */}
        <div>
          <label className="block text-sm font-medium text-surface-300 mb-1">Color Palette</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {colorPalette.map((c, i) => (
              <div key={i} className="relative group">
                <div className="w-8 h-8 rounded-lg border border-surface-600" style={{ backgroundColor: c }} />
                <button
                  type="button"
                  onClick={() => removeColor(i)}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity border-none cursor-pointer flex items-center justify-center"
                >
                  <IconX size={8} />
                </button>
              </div>
            ))}
            {colorPalette.length < 8 && (
              <div className="flex items-center gap-1">
                <input
                  type="color"
                  value={newColor}
                  onChange={(e) => setNewColor(e.target.value)}
                  className="w-8 h-8 rounded cursor-pointer"
                />
                <button
                  type="button"
                  onClick={addColor}
                  className="w-8 h-8 border border-dashed border-surface-600 rounded-lg flex items-center justify-center text-surface-500 hover:text-white hover:border-surface-400 bg-transparent cursor-pointer transition-colors"
                >
                  <IconPlus size={14} />
                </button>
              </div>
            )}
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
            {entity ? 'Save Changes' : 'Create Entity'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
