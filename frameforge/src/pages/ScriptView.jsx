import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import useStoryboardStore from '../stores/useStoryboardStore';
import useScriptStore from '../stores/useScriptStore';
import ScriptEditor from '../components/script/ScriptEditor';
import DialogueExtractor from '../components/script/DialogueExtractor';
import ScriptExport from '../components/script/ScriptExport';
import Tabs from '../components/ui/Tabs';

export default function ScriptView() {
  const { project, projectId } = useOutletContext();
  const { scenes, frames } = useStoryboardStore();
  const { saveScript, saving } = useScriptStore();

  const [activeSceneId, setActiveSceneId] = useState(null);
  const [view, setView] = useState('editor'); // editor | dialogue

  const sortedScenes = [...scenes].sort((a, b) => a.sequence_number - b.sequence_number);
  const activeScene = sortedScenes.find(s => s.id === activeSceneId) || sortedScenes[0];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-2.5 border-b border-surface-800 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="font-semibold text-white text-sm">Script</h2>
          <Tabs
            tabs={[
              { value: 'editor', label: 'Editor' },
              { value: 'dialogue', label: 'Dialogue', count: frames.filter(f => f.dialogue).length },
            ]}
            activeTab={view}
            onChange={setView}
          />
        </div>
        <ScriptExport
          scenes={sortedScenes}
          frames={frames}
          projectTitle={project?.title || 'Untitled'}
        />
      </div>

      {view === 'editor' ? (
        <div className="flex-1 flex overflow-hidden">
          {/* Scene list */}
          <div className="w-48 bg-surface-900 border-r border-surface-800 overflow-y-auto">
            <div className="p-2 space-y-0.5">
              {sortedScenes.map(scene => (
                <button
                  key={scene.id}
                  onClick={() => setActiveSceneId(scene.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer border-none ${
                    activeScene?.id === scene.id
                      ? 'bg-primary-600/20 text-primary-400'
                      : 'text-surface-400 hover:bg-surface-800 hover:text-white'
                  }`}
                >
                  <div className="font-medium truncate">{scene.title}</div>
                  <div className="text-[10px] text-surface-500 mt-0.5">Scene #{scene.sequence_number}</div>
                </button>
              ))}
              {sortedScenes.length === 0 && (
                <div className="text-center py-8 text-surface-600 text-xs">
                  No scenes yet
                </div>
              )}
            </div>
          </div>

          {/* Editor */}
          <div className="flex-1 p-4">
            {activeScene ? (
              <ScriptEditor
                content={activeScene.script_content}
                onSave={(content) => saveScript(activeScene.id, content)}
                saving={saving}
              />
            ) : (
              <div className="h-full flex items-center justify-center text-surface-500 text-sm">
                Select a scene to edit its script
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4">
          <DialogueExtractor frames={frames} scenes={sortedScenes} />
        </div>
      )}
    </div>
  );
}
