import { IconTrash, IconCopy, IconX, IconCheck } from '@tabler/icons-react';
import { motion } from 'framer-motion';
import { STATUS_ORDER, STATUS_CONFIG } from '../../data/statusColors';

export default function BulkActions({ count, onDelete, onDuplicate, onStatusChange, onClear }) {
  if (count === 0) return null;

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 20, opacity: 0 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-surface-800 border border-surface-700 rounded-xl shadow-2xl px-4 py-3 flex items-center gap-3"
    >
      <span className="text-sm text-white font-medium">{count} selected</span>

      <div className="w-px h-6 bg-surface-700" />

      <div className="flex items-center gap-1">
        {STATUS_ORDER.map(s => {
          const cfg = STATUS_CONFIG[s];
          return (
            <button
              key={s}
              onClick={() => onStatusChange(s)}
              title={`Set to ${cfg.label}`}
              className={`w-3 h-3 rounded-full ${cfg.color} cursor-pointer border-none hover:ring-2 hover:ring-white/30 transition-all`}
            />
          );
        })}
      </div>

      <div className="w-px h-6 bg-surface-700" />

      <button
        onClick={onDuplicate}
        className="p-2 text-surface-400 hover:text-white hover:bg-surface-700 rounded-lg transition-colors bg-transparent border-none cursor-pointer"
        title="Duplicate selected"
      >
        <IconCopy size={16} />
      </button>

      <button
        onClick={onDelete}
        className="p-2 text-red-400 hover:text-red-300 hover:bg-red-600/20 rounded-lg transition-colors bg-transparent border-none cursor-pointer"
        title="Delete selected"
      >
        <IconTrash size={16} />
      </button>

      <button
        onClick={onClear}
        className="p-2 text-surface-400 hover:text-white hover:bg-surface-700 rounded-lg transition-colors bg-transparent border-none cursor-pointer"
        title="Clear selection"
      >
        <IconX size={16} />
      </button>
    </motion.div>
  );
}
