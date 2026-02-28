import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { IconActivity, IconMessageCircle } from '@tabler/icons-react';
import useActivityStore from '../stores/useActivityStore';
import useAuthStore from '../stores/useAuthStore';
import useStoryboardStore from '../stores/useStoryboardStore';
import { commentsApi } from '../services/api';
import CommentThread from '../components/comments/CommentThread';
import CommentInput from '../components/comments/CommentInput';
import { formatTimestamp } from '../utils/helpers';
import { useToast } from '../components/ui/Toast';
import Tabs from '../components/ui/Tabs';

export default function ActivityPage() {
  const { projectId } = useOutletContext();
  const { user } = useAuthStore();
  const { activities, fetchActivities, getActionLabel } = useActivityStore();
  const { frames, selectedFrame, selectFrame } = useStoryboardStore();
  const { addToast } = useToast();

  const [tab, setTab] = useState('activity');
  const [comments, setComments] = useState([]);
  const [selectedFrameId, setSelectedFrameId] = useState(null);

  useEffect(() => {
    if (projectId) {
      fetchActivities(projectId);
    }
  }, [projectId]);

  useEffect(() => {
    if (selectedFrameId) {
      loadComments(selectedFrameId);
    }
  }, [selectedFrameId]);

  const loadComments = async (frameId) => {
    try {
      const data = await commentsApi.list(frameId);
      setComments(data);
    } catch {
      // Comments may not exist yet
    }
  };

  const handleAddComment = async (content) => {
    if (!selectedFrameId) return;
    try {
      const comment = await commentsApi.create({
        frame_id: selectedFrameId,
        user_id: user.id,
        content,
      });
      setComments(prev => [...prev, comment]);
      addToast('Comment added', 'success');
    } catch {
      addToast('Failed to add comment', 'error');
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await commentsApi.delete(commentId);
      setComments(prev => prev.filter(c => c.id !== commentId));
    } catch {
      addToast('Failed to delete comment', 'error');
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-2.5 border-b border-surface-800">
        <Tabs
          tabs={[
            { value: 'activity', label: 'Activity Feed' },
            { value: 'comments', label: 'Comments' },
          ]}
          activeTab={tab}
          onChange={setTab}
        />
      </div>

      {tab === 'activity' ? (
        <div className="flex-1 overflow-y-auto p-4">
          <div className="max-w-2xl mx-auto space-y-2">
            {activities.length === 0 ? (
              <div className="text-center py-16 text-surface-500">
                <IconActivity size={32} className="mx-auto mb-3 opacity-50" />
                <p>No activity yet</p>
              </div>
            ) : (
              activities.map((activity, i) => (
                <div key={activity.id || i} className="flex items-start gap-3 py-2">
                  <div className="w-6 h-6 bg-surface-700 rounded-full flex items-center justify-center text-[10px] font-bold text-surface-400 mt-0.5">
                    {(activity.user_id || '?').charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-surface-300">
                      <span className="text-white font-medium">User</span>{' '}
                      {getActionLabel(activity.action_type)}
                    </p>
                    <span className="text-[10px] text-surface-600">
                      {formatTimestamp(activity.created_at)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex overflow-hidden">
          {/* Frame list */}
          <div className="w-56 bg-surface-900 border-r border-surface-800 overflow-y-auto">
            <div className="p-2 space-y-0.5">
              {frames.map(frame => (
                <button
                  key={frame.id}
                  onClick={() => setSelectedFrameId(frame.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer border-none ${
                    selectedFrameId === frame.id
                      ? 'bg-primary-600/20 text-primary-400'
                      : 'text-surface-400 hover:bg-surface-800 hover:text-white'
                  }`}
                >
                  Frame #{frame.sequence_number}
                  {frame.action_description && (
                    <div className="text-[10px] text-surface-600 truncate mt-0.5">{frame.action_description}</div>
                  )}
                </button>
              ))}
              {frames.length === 0 && (
                <div className="text-center py-8 text-surface-600 text-xs">No frames</div>
              )}
            </div>
          </div>

          {/* Comments panel */}
          <div className="flex-1 flex flex-col p-4">
            {selectedFrameId ? (
              <>
                <div className="flex-1 overflow-y-auto mb-4">
                  <CommentThread
                    comments={comments}
                    currentUserId={user?.id}
                    onDelete={handleDeleteComment}
                  />
                </div>
                <CommentInput onSubmit={handleAddComment} />
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-surface-500 text-sm">
                <div className="text-center">
                  <IconMessageCircle size={32} className="mx-auto mb-3 opacity-50" />
                  <p>Select a frame to view comments</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
