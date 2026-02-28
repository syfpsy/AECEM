import { IconSearch, IconX } from '@tabler/icons-react';
import { ENTITY_TYPES, ENTITY_TYPE_LIST } from '../../data/entityTypes';

export default function EntityFilter({ filterType, searchQuery, onFilterChange, onSearchChange }) {
  return (
    <div className="flex items-center gap-3">
      {/* Search */}
      <div className="relative flex-1 max-w-xs">
        <IconSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search entities..."
          className="w-full pl-9 pr-8 py-2 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-surface-500 hover:text-white bg-transparent border-none cursor-pointer"
          >
            <IconX size={14} />
          </button>
        )}
      </div>

      {/* Type filter */}
      <div className="flex gap-1">
        <button
          onClick={() => onFilterChange(null)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer border-none ${
            !filterType ? 'bg-primary-600 text-white' : 'bg-surface-800 text-surface-400 hover:text-white'
          }`}
        >
          All
        </button>
        {ENTITY_TYPE_LIST.map(type => {
          const config = ENTITY_TYPES[type];
          return (
            <button
              key={type}
              onClick={() => onFilterChange(filterType === type ? null : type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer border-none ${
                filterType === type ? `${config.color} text-white` : 'bg-surface-800 text-surface-400 hover:text-white'
              }`}
            >
              {config.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
