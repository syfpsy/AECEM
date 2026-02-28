import { useEffect } from 'react';

export function useKeyboardShortcuts(shortcuts, enabled = true) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e) => {
      const key = [];
      if (e.ctrlKey || e.metaKey) key.push('Ctrl');
      if (e.shiftKey) key.push('Shift');
      if (e.altKey) key.push('Alt');

      const keyName = e.key === ' ' ? 'Space' : e.key;
      if (!['Control', 'Shift', 'Alt', 'Meta'].includes(keyName)) {
        key.push(keyName.length === 1 ? keyName.toUpperCase() : keyName);
      }

      const combo = key.join('+');
      const handler = shortcuts[combo];

      if (handler) {
        e.preventDefault();
        handler(e);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts, enabled]);
}
