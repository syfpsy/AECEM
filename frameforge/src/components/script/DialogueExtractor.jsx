import { IconMessageCircle } from '@tabler/icons-react';

export default function DialogueExtractor({ frames, scenes }) {
  const dialogueFrames = frames.filter(f => f.dialogue);

  if (dialogueFrames.length === 0) {
    return (
      <div className="text-center py-8 text-surface-500 text-sm">
        No dialogue found in frames. Add dialogue to frames in the storyboard view.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-white flex items-center gap-2">
        <IconMessageCircle size={16} />
        Extracted Dialogue ({dialogueFrames.length} lines)
      </h3>

      <div className="space-y-2">
        {dialogueFrames.map(frame => {
          const scene = scenes.find(s => s.id === frame.scene_id);
          return (
            <div key={frame.id} className="bg-surface-800 rounded-lg p-3 border border-surface-700">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] text-surface-500 font-mono">
                  {scene?.title} / Frame #{frame.sequence_number}
                </span>
              </div>
              <p className="text-sm text-white italic">"{frame.dialogue}"</p>
              {frame.action_description && (
                <p className="text-xs text-surface-400 mt-1">({frame.action_description})</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
