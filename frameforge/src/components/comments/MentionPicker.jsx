import { useState } from 'react';

export default function MentionPicker({ users = [], onSelect }) {
  const [search, setSearch] = useState('');

  const filtered = users.filter(u =>
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-surface-800 border border-surface-700 rounded-lg shadow-xl overflow-hidden max-h-40 w-60">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search users..."
        autoFocus
        className="w-full px-3 py-2 bg-transparent text-white text-sm border-b border-surface-700 focus:outline-none"
      />
      <div className="overflow-y-auto max-h-28">
        {filtered.map(user => (
          <button
            key={user.id}
            onClick={() => onSelect(user)}
            className="w-full px-3 py-2 text-left text-sm text-surface-300 hover:bg-surface-700 hover:text-white bg-transparent border-none cursor-pointer transition-colors"
          >
            {user.email}
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="px-3 py-2 text-xs text-surface-500">No users found</div>
        )}
      </div>
    </div>
  );
}
