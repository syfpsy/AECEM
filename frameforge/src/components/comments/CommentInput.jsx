import { useState } from 'react';
import { IconSend } from '@tabler/icons-react';

export default function CommentInput({ onSubmit, placeholder = 'Write a comment...' }) {
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    onSubmit(content.trim());
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={placeholder}
        className="flex-1 px-3 py-2 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
      />
      <button
        type="submit"
        disabled={!content.trim()}
        className="px-3 py-2 bg-primary-600 hover:bg-primary-500 disabled:opacity-30 text-white rounded-lg transition-colors cursor-pointer border-none"
      >
        <IconSend size={16} />
      </button>
    </form>
  );
}
