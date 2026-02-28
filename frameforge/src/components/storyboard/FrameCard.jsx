import { useState } from 'react';
import { motion } from 'framer-motion';
import { IconDots, IconTrash, IconCopy, IconEdit, IconCheck } from '@tabler/icons-react';
import Dropdown, { DropdownItem } from '../ui/Dropdown';
import { STATUS_CONFIG } from '../../data/statusColors';
import { formatDuration, truncate } from '../../utils/helpers';

export default function FrameCard({
  frame,
  selected,
  multiSelected,
  onSelect,
  onToggleSelect,
  onEdit,
  onDuplicate,
  onDelete,
  onStatusChange,
  dragHandleProps = {},
}) {
  const status = STATUS_CONFIG[frame.status] || STATUS_CONFIG.draft;

  return (
    <motion.div
      layout
      className={`bg-surface-800 rounded-lg overflow-hidden border transition-colors cursor-pointer group ${
        selected
          ? 'border-primary-500 ring-1 ring-primary-500/50'
          : multiSelected
            ? 'border-amber-500 ring-1 ring-amber-500/50'
            : 'border-surface-700 hover:border-surface-500'
      }`}
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey) {
          onToggleSelect?.(frame.id);
        } else {
          onSelect?.(frame);
        }
      }}
      {...dragHandleProps}
    >
      {/* Sketch preview */}
      <div className="aspect-video bg-surface-900 relative">
        {frame.sketch_data?.layers?.some(l => l.objects?.length > 0) ? (
          <div className="w-full h-full flex items-center justify-center text-xs text-surface-500">
            <SketchPreviewMini data={frame.sketch_data} />
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-surface-600 text-xs">No sketch</span>
          </div>
        )}

        {/* Frame number */}
        <div className="absolute top-1.5 left-1.5 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-mono">
          #{frame.sequence_number}
        </div>

        {/* Status badge */}
        <div className={`absolute top-1.5 right-1.5 ${status.color} text-white text-[10px] px-1.5 py-0.5 rounded font-medium`}>
          {status.label}
        </div>

        {/* Duration */}
        <div className="absolute bottom-1.5 right-1.5 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-mono">
          {formatDuration(frame.duration_ms)}
        </div>
      </div>

      {/* Info */}
      <div className="p-2.5">
        <div className="flex items-start justify-between gap-1">
          <p className="text-xs text-surface-300 line-clamp-2 flex-1">
            {frame.action_description || 'No description'}
          </p>
          <div onClick={e => e.stopPropagation()}>
            <Dropdown
              trigger={
                <button className="p-0.5 text-surface-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100 bg-transparent border-none cursor-pointer">
                  <IconDots size={14} />
                </button>
              }
            >
              <DropdownItem onClick={() => onEdit?.(frame)}>
                <span className="flex items-center gap-2"><IconEdit size={12} /> Edit</span>
              </DropdownItem>
              <DropdownItem onClick={() => onDuplicate?.(frame)}>
                <span className="flex items-center gap-2"><IconCopy size={12} /> Duplicate</span>
              </DropdownItem>
              {frame.status !== 'approved' && (
                <DropdownItem onClick={() => onStatusChange?.(frame.id, 'approved')}>
                  <span className="flex items-center gap-2"><IconCheck size={12} /> Approve</span>
                </DropdownItem>
              )}
              <DropdownItem danger onClick={() => onDelete?.(frame.id)}>
                <span className="flex items-center gap-2"><IconTrash size={12} /> Delete</span>
              </DropdownItem>
            </Dropdown>
          </div>
        </div>

        {frame.dialogue && (
          <p className="text-[10px] text-surface-500 italic mt-1 line-clamp-1">
            "{truncate(frame.dialogue, 40)}"
          </p>
        )}
      </div>
    </motion.div>
  );
}

function SketchPreviewMini({ data }) {
  if (!data?.layers) return null;

  const allObjects = data.layers
    .filter(l => l.visible !== false)
    .flatMap(l => l.objects || []);

  if (allObjects.length === 0) return null;

  const w = data.width || 1920;
  const h = data.height || 1080;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full">
      {allObjects.map((obj, i) => {
        if (obj.type === 'line' && obj.points?.length >= 4) {
          const d = obj.points.reduce((acc, val, idx) => {
            if (idx % 2 === 0) {
              return acc + (idx === 0 ? 'M' : 'L') + val + ',';
            }
            return acc + val + ' ';
          }, '');
          return <path key={i} d={d} stroke={obj.stroke || '#000'} strokeWidth={obj.strokeWidth || 2} fill="none" />;
        }
        if (obj.type === 'rect') {
          return <rect key={i} x={obj.x} y={obj.y} width={obj.width} height={obj.height} stroke={obj.stroke || '#000'} strokeWidth={obj.strokeWidth || 2} fill={obj.fill || 'none'} />;
        }
        if (obj.type === 'circle') {
          return <circle key={i} cx={obj.x} cy={obj.y} r={obj.radius} stroke={obj.stroke || '#000'} strokeWidth={obj.strokeWidth || 2} fill={obj.fill || 'none'} />;
        }
        return null;
      })}
    </svg>
  );
}
