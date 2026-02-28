import { NavLink, useParams } from 'react-router-dom';
import {
  IconLayoutBoard, IconBook2, IconMap, IconScript, IconSettings,
  IconArrowLeft, IconTimeline, IconMessages
} from '@tabler/icons-react';

const navItems = [
  { to: '', icon: IconLayoutBoard, label: 'Storyboard', end: true },
  { to: 'codex', icon: IconBook2, label: 'Codex' },
  { to: 'script', icon: IconScript, label: 'Script' },
  { to: 'map', icon: IconMap, label: 'Scene Map' },
  { to: 'timeline', icon: IconTimeline, label: 'Timeline' },
  { to: 'activity', icon: IconMessages, label: 'Activity' },
  { to: 'settings', icon: IconSettings, label: 'Settings' },
];

export default function Sidebar() {
  const { projectId } = useParams();

  return (
    <aside className="w-56 bg-surface-900 border-r border-surface-800 flex flex-col">
      <div className="p-3">
        <NavLink
          to="/"
          className="flex items-center gap-2 text-surface-400 hover:text-white text-sm no-underline transition-colors"
        >
          <IconArrowLeft size={16} />
          All Projects
        </NavLink>
      </div>

      <nav className="flex-1 px-2 space-y-0.5">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={label}
            to={`/project/${projectId}/${to}`}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm no-underline transition-colors ${
                isActive
                  ? 'bg-primary-600/20 text-primary-400'
                  : 'text-surface-400 hover:bg-surface-800 hover:text-white'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
