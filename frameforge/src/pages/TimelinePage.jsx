import { useOutletContext } from 'react-router-dom';
import useStoryboardStore from '../stores/useStoryboardStore';
import TimelineView from '../components/storyboard/TimelineView';

export default function TimelinePage() {
  const { project } = useOutletContext();
  const { scenes, frames, selectedFrame, selectFrame } = useStoryboardStore();

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 py-2.5 border-b border-surface-800">
        <h2 className="font-semibold text-white text-sm">Timeline &mdash; {project?.title || 'Project'}</h2>
      </div>
      <div className="flex-1">
        <TimelineView
          frames={frames}
          scenes={scenes}
          selectedFrame={selectedFrame}
          onSelectFrame={selectFrame}
        />
      </div>
    </div>
  );
}
