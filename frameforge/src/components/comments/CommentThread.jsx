import { formatTimestamp } from '../../utils/helpers';
import { IconTrash, IconEdit } from '@tabler/icons-react';

export default function CommentThread({ comments, currentUserId, onDelete, onEdit }) {
  if (comments.length === 0) {
    return (
      <div className="text-center py-6 text-surface-500 text-sm">
        No comments yet. Be the first to comment.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {comments.map(comment => {
        const isOwn = comment.user_id === currentUserId;
        return (
          <div key={comment.id} className="bg-surface-800 rounded-lg p-3 border border-surface-700">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                  {(comment.user_id || '?').charAt(0).toUpperCase()}
                </div>
                <span className="text-xs text-surface-400">
                  {formatTimestamp(comment.created_at)}
                </span>
                {comment.updated_at !== comment.created_at && (
                  <span className="text-[10px] text-surface-600">(edited)</span>
                )}
              </div>
              {isOwn && (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onEdit?.(comment)}
                    className="p-1 text-surface-500 hover:text-white bg-transparent border-none cursor-pointer"
                  >
                    <IconEdit size={12} />
                  </button>
                  <button
                    onClick={() => onDelete?.(comment.id)}
                    className="p-1 text-surface-500 hover:text-red-400 bg-transparent border-none cursor-pointer"
                  >
                    <IconTrash size={12} />
                  </button>
                </div>
              )}
            </div>
            <p className="text-sm text-surface-200 whitespace-pre-wrap">{comment.content}</p>
          </div>
        );
      })}
    </div>
  );
}
