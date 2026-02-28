import { useOutletContext } from 'react-router-dom';
import {
  IconPalette, IconClock, IconMaximize, IconKeyboard, IconDownload, IconRefresh
} from '@tabler/icons-react';
import useSettingsStore from '../stores/useSettingsStore';
import useProjectStore from '../stores/useProjectStore';
import useStoryboardStore from '../stores/useStoryboardStore';
import { ASPECT_RATIOS, FPS_OPTIONS } from '../data/aspectRatios';
import { KEYBOARD_SHORTCUTS } from '../utils/constants';
import { useExport } from '../hooks/useExport';
import { useToast } from '../components/ui/Toast';

export default function SettingsView() {
  const { project, projectId } = useOutletContext();
  const { updateProject } = useProjectStore();
  const { scenes, frames } = useStoryboardStore();
  const settings = useSettingsStore();
  const { exporting, exportPDF } = useExport();
  const { addToast } = useToast();

  const handleProjectUpdate = async (field, value) => {
    try {
      await updateProject(projectId, { [field]: value });
      addToast('Setting updated', 'success');
    } catch {
      addToast('Failed to update setting', 'error');
    }
  };

  const handleExportPDF = async () => {
    if (!project) return;
    try {
      await exportPDF(project, scenes, frames);
      addToast('PDF exported', 'success');
    } catch {
      addToast('Export failed', 'error');
    }
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-2xl mx-auto p-6 space-y-8">
        <h2 className="text-xl font-bold text-white">Settings</h2>

        {/* Project settings */}
        <section>
          <h3 className="text-sm font-semibold text-surface-300 mb-4 flex items-center gap-2">
            <IconMaximize size={16} />
            Project Settings
          </h3>
          <div className="bg-surface-900 rounded-lg border border-surface-800 p-4 space-y-4">
            <div>
              <label className="block text-xs text-surface-400 mb-1">Project Title</label>
              <input
                type="text"
                defaultValue={project?.title || ''}
                onBlur={(e) => handleProjectUpdate('title', e.target.value)}
                className="w-full px-3 py-2 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500"
              />
            </div>
            <div>
              <label className="block text-xs text-surface-400 mb-1">Description</label>
              <textarea
                defaultValue={project?.description || ''}
                onBlur={(e) => handleProjectUpdate('description', e.target.value)}
                rows={2}
                className="w-full px-3 py-2 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 resize-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-surface-400 mb-1">FPS</label>
                <select
                  defaultValue={project?.fps || 24}
                  onChange={(e) => handleProjectUpdate('fps', Number(e.target.value))}
                  className="w-full px-3 py-2 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500"
                >
                  {FPS_OPTIONS.map(f => <option key={f} value={f}>{f} fps</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-surface-400 mb-1">Aspect Ratio</label>
                <select
                  defaultValue={project?.aspect_ratio || '16:9'}
                  onChange={(e) => handleProjectUpdate('aspect_ratio', e.target.value)}
                  className="w-full px-3 py-2 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500"
                >
                  {ASPECT_RATIOS.map(ar => <option key={ar.value} value={ar.value}>{ar.label}</option>)}
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* App settings */}
        <section>
          <h3 className="text-sm font-semibold text-surface-300 mb-4 flex items-center gap-2">
            <IconPalette size={16} />
            Appearance
          </h3>
          <div className="bg-surface-900 rounded-lg border border-surface-800 p-4 space-y-4">
            <div>
              <label className="block text-xs text-surface-400 mb-1">Theme</label>
              <select
                value={settings.theme}
                onChange={(e) => settings.updateSetting('theme', e.target.value)}
                className="w-full px-3 py-2 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500"
              >
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="system">System</option>
              </select>
            </div>
          </div>
        </section>

        {/* Defaults */}
        <section>
          <h3 className="text-sm font-semibold text-surface-300 mb-4 flex items-center gap-2">
            <IconClock size={16} />
            Defaults
          </h3>
          <div className="bg-surface-900 rounded-lg border border-surface-800 p-4 space-y-4">
            <div>
              <label className="block text-xs text-surface-400 mb-1">
                Default Frame Duration: {(settings.defaultFrameDuration / 1000).toFixed(1)}s
              </label>
              <input
                type="range"
                min="500"
                max="10000"
                step="500"
                value={settings.defaultFrameDuration}
                onChange={(e) => settings.updateSetting('defaultFrameDuration', Number(e.target.value))}
                className="w-full accent-primary-500"
              />
            </div>
            <div>
              <label className="block text-xs text-surface-400 mb-1">
                Auto-save Interval: {settings.autoSaveInterval / 1000}s
              </label>
              <select
                value={settings.autoSaveInterval}
                onChange={(e) => settings.updateSetting('autoSaveInterval', Number(e.target.value))}
                className="w-full px-3 py-2 bg-surface-800 border border-surface-700 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500"
              >
                <option value={10000}>10 seconds</option>
                <option value={30000}>30 seconds</option>
                <option value={60000}>1 minute</option>
                <option value={300000}>5 minutes</option>
              </select>
            </div>
          </div>
        </section>

        {/* Export */}
        <section>
          <h3 className="text-sm font-semibold text-surface-300 mb-4 flex items-center gap-2">
            <IconDownload size={16} />
            Export
          </h3>
          <div className="bg-surface-900 rounded-lg border border-surface-800 p-4 space-y-3">
            <button
              onClick={handleExportPDF}
              disabled={exporting}
              className="w-full py-2.5 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer border-none flex items-center justify-center gap-2"
            >
              <IconDownload size={16} />
              {exporting ? 'Exporting...' : 'Export Storyboard as PDF'}
            </button>
            <p className="text-[10px] text-surface-500">
              Exports all scenes and frames as a landscape PDF document.
            </p>
          </div>
        </section>

        {/* Keyboard shortcuts */}
        <section>
          <h3 className="text-sm font-semibold text-surface-300 mb-4 flex items-center gap-2">
            <IconKeyboard size={16} />
            Keyboard Shortcuts
          </h3>
          <div className="bg-surface-900 rounded-lg border border-surface-800 overflow-hidden">
            {Object.entries(KEYBOARD_SHORTCUTS).map(([shortcut, action]) => (
              <div key={shortcut} className="flex items-center justify-between px-4 py-2.5 border-b border-surface-800 last:border-b-0">
                <span className="text-sm text-surface-300">{action}</span>
                <kbd className="bg-surface-800 text-surface-400 px-2 py-0.5 rounded text-xs font-mono">{shortcut}</kbd>
              </div>
            ))}
          </div>
        </section>

        {/* Reset */}
        <section>
          <button
            onClick={() => { settings.resetSettings(); addToast('Settings reset', 'info'); }}
            className="px-4 py-2 bg-surface-800 hover:bg-surface-700 text-surface-400 hover:text-white rounded-lg text-sm transition-colors cursor-pointer border border-surface-700 flex items-center gap-2"
          >
            <IconRefresh size={16} />
            Reset to Defaults
          </button>
        </section>
      </div>
    </div>
  );
}
