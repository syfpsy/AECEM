import { Outlet } from 'react-router-dom';
import { IconMovie } from '@tabler/icons-react';
import useAuthStore from '../../stores/useAuthStore';

export default function Layout() {
  const { user, signOut } = useAuthStore();

  return (
    <div className="min-h-screen bg-surface-950 text-white">
      <header className="h-14 border-b border-surface-800 flex items-center justify-between px-4">
        <a href="/" className="flex items-center gap-2 text-primary-400 font-bold text-lg no-underline">
          <IconMovie size={24} />
          FrameForge
        </a>
        {user && (
          <div className="flex items-center gap-3">
            <span className="text-sm text-surface-400">{user.email}</span>
            <button
              onClick={signOut}
              className="text-sm text-surface-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
            >
              Sign Out
            </button>
          </div>
        )}
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
