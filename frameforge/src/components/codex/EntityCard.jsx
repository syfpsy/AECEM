import { IconDots, IconTrash, IconEdit } from '@tabler/icons-react';
import { ENTITY_TYPES } from '../../data/entityTypes';
import Dropdown, { DropdownItem } from '../ui/Dropdown';

export default function EntityCard({ entity, usageCount = 0, onEdit, onDelete, onSelect, selected }) {
  const typeConfig = ENTITY_TYPES[entity.entity_type] || {};

  return (
    <div
      onClick={() => onSelect?.(entity)}
      className={`bg-surface-800 rounded-lg border transition-colors cursor-pointer group ${
        selected
          ? 'border-primary-500 ring-1 ring-primary-500/30'
          : 'border-surface-700 hover:border-surface-500'
      }`}
    >
      {/* Reference image or color block */}
      <div className="aspect-square bg-surface-900 rounded-t-lg overflow-hidden relative">
        {entity.reference_images?.length > 0 ? (
          <img src={entity.reference_images[0]} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white/80"
              style={{ backgroundColor: typeConfig.hex || '#6b7280' }}
            >
              {entity.name?.charAt(0)?.toUpperCase()}
            </div>
          </div>
        )}

        {/* Type badge */}
        <div className={`absolute top-2 left-2 ${typeConfig.color} text-white text-[10px] px-1.5 py-0.5 rounded font-medium`}>
          {typeConfig.label}
        </div>

        {/* Menu */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={e => e.stopPropagation()}>
          <Dropdown
            trigger={
              <button className="p-1 bg-black/60 rounded text-white hover:bg-black/80 border-none cursor-pointer">
                <IconDots size={14} />
              </button>
            }
          >
            <DropdownItem onClick={() => onEdit?.(entity)}>
              <span className="flex items-center gap-2"><IconEdit size={12} /> Edit</span>
            </DropdownItem>
            <DropdownItem danger onClick={() => onDelete?.(entity.id)}>
              <span className="flex items-center gap-2"><IconTrash size={12} /> Delete</span>
            </DropdownItem>
          </Dropdown>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <h4 className="font-medium text-white text-sm truncate">{entity.name}</h4>
        {entity.description && (
          <p className="text-xs text-surface-400 mt-1 line-clamp-2">{entity.description}</p>
        )}
        <div className="flex items-center justify-between mt-2">
          <span className="text-[10px] text-surface-500">
            Used in {usageCount} frame{usageCount !== 1 ? 's' : ''}
          </span>
          {entity.metadata?.color_palette && (
            <div className="flex gap-0.5">
              {(entity.metadata.color_palette || []).slice(0, 4).map((c, i) => (
                <div key={i} className="w-3 h-3 rounded-sm" style={{ backgroundColor: c }} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
