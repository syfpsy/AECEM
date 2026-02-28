import { IconGripVertical } from '@tabler/icons-react';

export default function SceneNode({ scene, position, selected, onSelect, onDragStart, frameCount = 0 }) {
  return (
    <div
      className={`absolute bg-surface-800 rounded-lg border-2 transition-colors cursor-pointer select-none ${
        selected
          ? 'border-primary-500 ring-2 ring-primary-500/30'
          : 'border-surface-600 hover:border-surface-400'
      }`}
      style={{
        left: position.x,
        top: position.y,
        minWidth: 160,
      }}
      onClick={() => onSelect?.(scene)}
      onMouseDown={(e) => {
        if (e.button === 0) onDragStart?.(scene.id, e);
      }}
    >
      <div className="px-3 py-2 flex items-center gap-2">
        <IconGripVertical size={14} className="text-surface-600 cursor-grab" />
        <div className="flex-1 min-w-0">
          <div className="font-medium text-white text-sm truncate">{scene.title}</div>
          <div className="text-[10px] text-surface-500">
            #{scene.sequence_number} &middot; {frameCount} frames
          </div>
        </div>
      </div>
      {scene.description && (
        <div className="px-3 pb-2 text-[10px] text-surface-400 line-clamp-2">
          {scene.description}
        </div>
      )}
    </div>
  );
}
