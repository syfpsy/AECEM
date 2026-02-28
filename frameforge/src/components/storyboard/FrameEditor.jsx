import { useState, useEffect } from 'react';
import { IconX, IconPencil, IconDeviceFloppy } from '@tabler/icons-react';
import { STATUS_CONFIG, STATUS_ORDER } from '../../data/statusColors';
import { useDebouncedCallback } from '../../hooks/useDebounce';

export default function FrameEditor({ frame, onUpdate, onOpenCanvas, onClose }) {
  const [actionDescription, setActionDescription] = useState(frame?.action_description || '');
  const [dialogue, setDialogue] = useState(frame?.dialogue || '');
  const [cameraNotes, setCameraNotes] = useState(frame?.camera_notes || '');
  const [durationMs, setDurationMs] = useState(frame?.duration_ms || 3000);
  const [status, setStatus] = useState(frame?.status || 'draft');

  useEffect(() => {
    if (frame) {
      setActionDescription(frame.action_description || '');
      setDialogue(frame.dialogue || '');
      setCameraNotes(frame.camera_notes || '');
      setDurationMs(frame.duration_ms || 3000);
      setStatus(frame.status || 'draft');
    }
  }, [frame?.id]);

  const debouncedSave = useDebouncedCallback((updates) => {
    onUpdate(frame.id, updates);
  }, 800);

  const handleFieldChange = (field, value) => {
    const setters = {
      action_description: setActionDescription,
      dialogue: setDialogue,
      camera_notes: setCameraNotes,
    };
    setters[field]?.(value);
    debouncedSave({ [field]: value });
  };

  const handleDurationChange = (value) => {
    const ms = Math.max(100, Number(value));
    setDurationMs(ms);
    debouncedSave({ duration_ms: ms });
  };

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    onUpdate(frame.id, { status: newStatus });
  };

  if (!frame) {
    return (
      <div className="w-80 bg-surface-900 border-l border-surface-800 flex items-center justify-center">
        <p className="text-surface-500 text-sm">Select a frame to edit</p>
      </div>
    );
  }

  const statusConfig = STATUS_CONFIG[status];

  return (
    <div className="w-80 bg-surface-900 border-l border-surface-800 flex flex-col">
      {/* Header */}
      <div className="p-3 border-b border-surface-800 flex items-center justify-between">
        <h3 className="font-semibold text-white text-sm">Frame #{frame.sequence_number}</h3>
        <button
          onClick={onClose}
          className="p-1 text-surface-500 hover:text-white bg-transparent border-none cursor-pointer"
        >
          <IconX size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* Sketch preview + edit button */}
        <div className="relative">
          <div className="aspect-video bg-surface-800 rounded-lg overflow-hidden border border-surface-700">
            {frame.sketch_data?.layers?.some(l => l.objects?.length > 0) ? (
              <div className="w-full h-full flex items-center justify-center text-xs text-surface-500">
                Sketch data present
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-surface-600">
                No sketch
              </div>
            )}
          </div>
          <button
            onClick={() => onOpenCanvas?.(frame)}
            className="absolute bottom-2 right-2 p-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition-colors cursor-pointer border-none"
          >
            <IconPencil size={16} />
          </button>
        </div>

        {/* Status */}
        <div>
          <label className="block text-xs font-medium text-surface-400 mb-1.5">Status</label>
          <div className="flex gap-1">
            {STATUS_ORDER.map(s => {
              const cfg = STATUS_CONFIG[s];
              return (
                <button
                  key={s}
                  onClick={() => handleStatusChange(s)}
                  className={`flex-1 py-1.5 text-[10px] font-medium rounded transition-colors cursor-pointer border ${
                    status === s
                      ? `${cfg.color} text-white border-transparent`
                      : 'bg-surface-800 text-surface-400 border-surface-700 hover:border-surface-500'
                  }`}
                >
                  {cfg.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-xs font-medium text-surface-400 mb-1.5">
            Duration: {(durationMs / 1000).toFixed(1)}s
          </label>
          <input
            type="range"
            min="100"
            max="10000"
            step="100"
            value={durationMs}
            onChange={(e) => handleDurationChange(e.target.value)}
            className="w-full accent-primary-500"
          />
        </div>

        {/* Action description */}
        <div>
          <label className="block text-xs font-medium text-surface-400 mb-1.5">Action Description</label>
          <textarea
            value={actionDescription}
            onChange={(e) => handleFieldChange('action_description', e.target.value)}
            placeholder="Describe the action in this frame..."
            rows={3}
            className="w-full px-3 py-2 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors resize-none"
          />
        </div>

        {/* Dialogue */}
        <div>
          <label className="block text-xs font-medium text-surface-400 mb-1.5">Dialogue</label>
          <textarea
            value={dialogue}
            onChange={(e) => handleFieldChange('dialogue', e.target.value)}
            placeholder="Character dialogue..."
            rows={2}
            className="w-full px-3 py-2 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors resize-none italic"
          />
        </div>

        {/* Camera notes */}
        <div>
          <label className="block text-xs font-medium text-surface-400 mb-1.5">Camera Notes</label>
          <textarea
            value={cameraNotes}
            onChange={(e) => handleFieldChange('camera_notes', e.target.value)}
            placeholder="Camera angles, movements..."
            rows={2}
            className="w-full px-3 py-2 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors resize-none"
          />
        </div>
      </div>
    </div>
  );
}
