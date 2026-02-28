import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IconDots, IconTrash, IconEdit, IconArchive, IconClock } from '@tabler/icons-react';
import Dropdown, { DropdownItem } from '../ui/Dropdown';
import ConfirmDialog from '../ui/ConfirmDialog';
import { formatTimestamp } from '../../utils/helpers';

export default function ProjectCard({ project, onDelete, onEdit, onArchive }) {
  const navigate = useNavigate();
  const [showDelete, setShowDelete] = useState(false);

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface-900 border border-surface-800 rounded-xl overflow-hidden hover:border-surface-600 transition-colors group cursor-pointer"
        onClick={() => navigate(`/project/${project.id}`)}
      >
        {/* Thumbnail */}
        <div className="aspect-video bg-surface-800 relative overflow-hidden">
          {project.thumbnail_url ? (
            <img src={project.thumbnail_url} alt="" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-4xl font-bold text-surface-700">
                {project.title?.charAt(0)?.toUpperCase() || 'P'}
              </div>
            </div>
          )}
          {project.archived && (
            <div className="absolute top-2 left-2 bg-amber-600/80 text-white text-xs px-2 py-0.5 rounded">
              Archived
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white truncate">{project.title}</h3>
              {project.description && (
                <p className="text-surface-400 text-sm mt-1 line-clamp-2">{project.description}</p>
              )}
            </div>
            <div onClick={e => e.stopPropagation()}>
              <Dropdown
                trigger={
                  <button className="p-1 text-surface-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100 bg-transparent border-none cursor-pointer">
                    <IconDots size={18} />
                  </button>
                }
              >
                <DropdownItem onClick={() => onEdit(project)}>
                  <span className="flex items-center gap-2"><IconEdit size={14} /> Edit</span>
                </DropdownItem>
                <DropdownItem onClick={() => onArchive(project)}>
                  <span className="flex items-center gap-2"><IconArchive size={14} /> {project.archived ? 'Unarchive' : 'Archive'}</span>
                </DropdownItem>
                <DropdownItem danger onClick={() => setShowDelete(true)}>
                  <span className="flex items-center gap-2"><IconTrash size={14} /> Delete</span>
                </DropdownItem>
              </Dropdown>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-3 text-xs text-surface-500">
            <span>{project.fps} fps</span>
            <span>{project.aspect_ratio}</span>
            <span className="flex items-center gap-1 ml-auto">
              <IconClock size={12} />
              {formatTimestamp(project.updated_at)}
            </span>
          </div>
        </div>
      </motion.div>

      <ConfirmDialog
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={() => onDelete(project.id)}
        title="Delete Project"
        message={`Are you sure you want to delete "${project.title}"? This will permanently remove all scenes, frames, and entities. This action cannot be undone.`}
      />
    </>
  );
}
