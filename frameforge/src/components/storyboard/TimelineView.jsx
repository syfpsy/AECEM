import { useMemo, useRef } from 'react';
import { STATUS_CONFIG } from '../../data/statusColors';
import { formatDuration } from '../../utils/helpers';

export default function TimelineView({ frames, scenes, onSelectFrame, selectedFrame }) {
  const containerRef = useRef();

  const timelineData = useMemo(() => {
    let currentTime = 0;
    const sortedFrames = [...frames].sort((a, b) => {
      const sceneA = scenes.find(s => s.id === a.scene_id);
      const sceneB = scenes.find(s => s.id === b.scene_id);
      const seqDiff = (sceneA?.sequence_number || 0) - (sceneB?.sequence_number || 0);
      if (seqDiff !== 0) return seqDiff;
      return a.sequence_number - b.sequence_number;
    });

    return sortedFrames.map((frame) => {
      const start = currentTime;
      const duration = frame.duration_ms || 3000;
      currentTime += duration;
      const scene = scenes.find(s => s.id === frame.scene_id);
      return { ...frame, start, end: currentTime, sceneName: scene?.title || 'Unknown' };
    });
  }, [frames, scenes]);

  const totalDuration = timelineData[timelineData.length - 1]?.end || 0;
  const pixelsPerMs = 0.12;
  const totalWidth = Math.max(totalDuration * pixelsPerMs, 800);

  // Group frames by scene for color banding
  const sceneColors = useMemo(() => {
    const colors = ['bg-blue-500/10', 'bg-emerald-500/10', 'bg-purple-500/10', 'bg-amber-500/10', 'bg-cyan-500/10'];
    const map = {};
    scenes.forEach((s, i) => { map[s.id] = colors[i % colors.length]; });
    return map;
  }, [scenes]);

  return (
    <div className="h-full bg-surface-900 flex flex-col">
      <div className="px-4 py-2 border-b border-surface-800 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">Timeline</h3>
        <span className="text-xs text-surface-500">
          Total: {formatDuration(totalDuration)} | {frames.length} frames
        </span>
      </div>

      <div ref={containerRef} className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="relative min-h-full" style={{ width: totalWidth }}>
          {/* Ruler */}
          <div className="sticky top-0 h-7 bg-surface-800 border-b border-surface-700 z-10">
            {Array.from({ length: Math.ceil(totalDuration / 1000) + 1 }).map((_, i) => (
              <div
                key={i}
                className="absolute top-0 bottom-0 flex items-end pb-1"
                style={{ left: i * 1000 * pixelsPerMs }}
              >
                <div className="w-px h-2 bg-surface-600" />
                <span className="text-[9px] text-surface-500 ml-1">{i}s</span>
              </div>
            ))}
          </div>

          {/* Frames */}
          <div className="relative" style={{ height: 120 }}>
            {timelineData.map((frame) => {
              const width = (frame.end - frame.start) * pixelsPerMs;
              const status = STATUS_CONFIG[frame.status] || STATUS_CONFIG.draft;
              const isSelected = selectedFrame?.id === frame.id;

              return (
                <div
                  key={frame.id}
                  onClick={() => onSelectFrame(frame)}
                  className={`absolute top-2 bottom-2 rounded-md cursor-pointer transition-all group border ${
                    isSelected
                      ? 'border-primary-400 ring-1 ring-primary-400/50 z-10'
                      : 'border-surface-700 hover:border-surface-500'
                  } ${sceneColors[frame.scene_id] || 'bg-surface-800/50'}`}
                  style={{
                    left: frame.start * pixelsPerMs,
                    width: Math.max(width, 30),
                  }}
                >
                  <div className="p-1.5 h-full flex flex-col overflow-hidden">
                    <div className="flex items-center gap-1 mb-1">
                      <span className="text-[9px] font-mono text-surface-400">#{frame.sequence_number}</span>
                      <div className={`w-1.5 h-1.5 rounded-full ${status.color}`} />
                    </div>
                    <p className="text-[9px] text-surface-300 line-clamp-2 flex-1">
                      {frame.action_description || frame.sceneName}
                    </p>
                    <div className="text-[8px] text-surface-500 mt-auto">
                      {formatDuration(frame.duration_ms)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Playhead indicator for selected frame */}
          {selectedFrame && (() => {
            const td = timelineData.find(f => f.id === selectedFrame.id);
            if (!td) return null;
            return (
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-primary-500 z-20 pointer-events-none"
                style={{ left: td.start * pixelsPerMs }}
              />
            );
          })()}
        </div>
      </div>
    </div>
  );
}
