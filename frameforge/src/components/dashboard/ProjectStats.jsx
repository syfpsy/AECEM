import { IconLayoutBoard, IconMovie, IconPhoto, IconBook2 } from '@tabler/icons-react';

export default function ProjectStats({ projectCount, sceneCount = 0, frameCount = 0, entityCount = 0 }) {
  const stats = [
    { label: 'Projects', value: projectCount, icon: IconLayoutBoard, color: 'text-primary-400' },
    { label: 'Scenes', value: sceneCount, icon: IconMovie, color: 'text-emerald-400' },
    { label: 'Frames', value: frameCount, icon: IconPhoto, color: 'text-amber-400' },
    { label: 'Entities', value: entityCount, icon: IconBook2, color: 'text-purple-400' },
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="bg-surface-900 border border-surface-800 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Icon size={20} className={color} />
            <div>
              <div className="text-2xl font-bold text-white">{value}</div>
              <div className="text-xs text-surface-500">{label}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
