import { IconDownload } from '@tabler/icons-react';

export default function ScriptExport({ scenes, frames, projectTitle }) {
  const handleExport = () => {
    let text = `${projectTitle}\n${'='.repeat(projectTitle.length)}\n\n`;

    scenes.forEach(scene => {
      text += `\n## ${scene.title}\n`;
      if (scene.description) text += `${scene.description}\n`;
      text += '\n';

      const sceneFrames = frames
        .filter(f => f.scene_id === scene.id)
        .sort((a, b) => a.sequence_number - b.sequence_number);

      sceneFrames.forEach(frame => {
        text += `### Frame ${frame.sequence_number}`;
        if (frame.duration_ms) text += ` (${(frame.duration_ms / 1000).toFixed(1)}s)`;
        text += '\n';

        if (frame.action_description) text += `ACTION: ${frame.action_description}\n`;
        if (frame.dialogue) text += `DIALOGUE: "${frame.dialogue}"\n`;
        if (frame.camera_notes) text += `CAMERA: ${frame.camera_notes}\n`;
        text += '\n';
      });
    });

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `${projectTitle.replace(/[^a-zA-Z0-9]/g, '_')}_script.txt`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleExport}
      className="px-3 py-2 bg-surface-800 hover:bg-surface-700 text-white rounded-lg text-sm transition-colors flex items-center gap-2 cursor-pointer border border-surface-700"
    >
      <IconDownload size={16} />
      Export Script
    </button>
  );
}
