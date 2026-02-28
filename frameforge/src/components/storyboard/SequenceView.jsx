import { useMemo } from 'react';
import { STATUS_CONFIG } from '../../data/statusColors';
import { formatDuration } from '../../utils/helpers';

export default function SequenceView({ frames, scenes, onSelectFrame, selectedFrame, onEditFrame }) {
  const sortedFrames = useMemo(() => {
    return [...frames].sort((a, b) => {
      const sceneA = scenes.find(s => s.id === a.scene_id);
      const sceneB = scenes.find(s => s.id === b.scene_id);
      const seqDiff = (sceneA?.sequence_number || 0) - (sceneB?.sequence_number || 0);
      if (seqDiff !== 0) return seqDiff;
      return a.sequence_number - b.sequence_number;
    });
  }, [frames, scenes]);

  return (
    <div className="h-full overflow-y-auto p-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {sortedFrames.map((frame, index) => {
            const scene = scenes.find(s => s.id === frame.scene_id);
            const status = STATUS_CONFIG[frame.status] || STATUS_CONFIG.draft;
            const isSelected = selectedFrame?.id === frame.id;

            return (
              <div
                key={frame.id}
                onClick={() => onSelectFrame(frame)}
                className={`bg-surface-800 rounded-lg overflow-hidden cursor-pointer transition-all border ${
                  isSelected
                    ? 'border-primary-500 ring-1 ring-primary-500/30'
                    : 'border-surface-700 hover:border-surface-500'
                }`}
              >
                {/* Preview */}
                <div className="aspect-video bg-surface-900 relative">
                  <div className="absolute top-1 left-1 bg-black/60 text-white text-[9px] px-1 py-0.5 rounded font-mono">
                    {index + 1}
                  </div>
                  <div className={`absolute top-1 right-1 ${status.color} text-white text-[8px] px-1 py-0.5 rounded`}>
                    {status.label}
                  </div>
                  <div className="absolute bottom-1 right-1 bg-black/60 text-white text-[8px] px-1 py-0.5 rounded font-mono">
                    {formatDuration(frame.duration_ms)}
                  </div>
                </div>

                {/* Info */}
                <div className="p-2">
                  <div className="text-[10px] text-surface-500 mb-0.5">
                    {scene?.title || 'Unknown Scene'}
                  </div>
                  <p className="text-xs text-surface-300 line-clamp-2">
                    {frame.action_description || 'No description'}
                  </p>
                  {frame.dialogue && (
                    <p className="text-[10px] text-surface-500 italic mt-1 line-clamp-1">
                      "{frame.dialogue}"
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {sortedFrames.length === 0 && (
          <div className="text-center py-20 text-surface-500">
            No frames yet. Add scenes and frames to get started.
          </div>
        )}
      </div>
    </div>
  );
}
