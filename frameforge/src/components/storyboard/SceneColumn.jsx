import { useState } from 'react';
import { motion } from 'framer-motion';
import { IconPlus, IconDots, IconTrash, IconEdit, IconGripVertical } from '@tabler/icons-react';
import FrameCard from './FrameCard';
import Dropdown, { DropdownItem } from '../ui/Dropdown';
import ConfirmDialog from '../ui/ConfirmDialog';

export default function SceneColumn({
  scene,
  frames,
  selectedFrame,
  selectedFrameIds,
  onSelectFrame,
  onToggleFrameSelect,
  onEditFrame,
  onDuplicateFrame,
  onDeleteFrame,
  onStatusChange,
  onAddFrame,
  onEditScene,
  onDeleteScene,
  onDragStart,
  onDragOver,
  onDrop,
}) {
  const [showDelete, setShowDelete] = useState(false);

  return (
    <>
      <motion.div
        layout
        className="flex-shrink-0 w-72 bg-surface-900/50 rounded-xl border border-surface-800 flex flex-col max-h-full"
        onDragOver={(e) => { e.preventDefault(); onDragOver?.(scene.id); }}
        onDrop={(e) => { e.preventDefault(); onDrop?.(scene.id); }}
      >
        {/* Scene header */}
        <div className="p-3 border-b border-surface-800 flex items-center gap-2">
          <IconGripVertical size={16} className="text-surface-600 cursor-grab" />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-white text-sm truncate">{scene.title}</h3>
            <span className="text-[10px] text-surface-500">{frames.length} frame{frames.length !== 1 ? 's' : ''}</span>
          </div>
          <Dropdown
            trigger={
              <button className="p-1 text-surface-500 hover:text-white transition-colors bg-transparent border-none cursor-pointer">
                <IconDots size={16} />
              </button>
            }
          >
            <DropdownItem onClick={() => onEditScene?.(scene)}>
              <span className="flex items-center gap-2"><IconEdit size={14} /> Edit Scene</span>
            </DropdownItem>
            <DropdownItem danger onClick={() => setShowDelete(true)}>
              <span className="flex items-center gap-2"><IconTrash size={14} /> Delete Scene</span>
            </DropdownItem>
          </Dropdown>
        </div>

        {/* Frames */}
        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {frames.map((frame) => (
            <div
              key={frame.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', frame.id);
                onDragStart?.(frame);
              }}
            >
              <FrameCard
                frame={frame}
                selected={selectedFrame?.id === frame.id}
                multiSelected={selectedFrameIds?.includes(frame.id)}
                onSelect={onSelectFrame}
                onToggleSelect={onToggleFrameSelect}
                onEdit={onEditFrame}
                onDuplicate={onDuplicateFrame}
                onDelete={onDeleteFrame}
                onStatusChange={onStatusChange}
              />
            </div>
          ))}

          {frames.length === 0 && (
            <div className="text-center py-8 text-surface-600 text-xs">
              No frames yet
            </div>
          )}
        </div>

        {/* Add frame button */}
        <div className="p-2 border-t border-surface-800">
          <button
            onClick={() => onAddFrame?.(scene.id)}
            className="w-full py-2 flex items-center justify-center gap-1.5 text-surface-400 hover:text-white hover:bg-surface-800 rounded-lg text-xs transition-colors bg-transparent border border-dashed border-surface-700 cursor-pointer"
          >
            <IconPlus size={14} />
            Add Frame
          </button>
        </div>
      </motion.div>

      <ConfirmDialog
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={() => onDeleteScene?.(scene.id)}
        title="Delete Scene"
        message={`Delete "${scene.title}" and all its frames? This cannot be undone.`}
      />
    </>
  );
}
