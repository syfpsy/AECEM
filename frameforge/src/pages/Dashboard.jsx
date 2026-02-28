import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { IconPlus, IconSearch, IconArchive } from '@tabler/icons-react';
import useAuthStore from '../stores/useAuthStore';
import useProjectStore from '../stores/useProjectStore';
import ProjectCard from '../components/dashboard/ProjectCard';
import ProjectStats from '../components/dashboard/ProjectStats';
import CreateProjectModal from '../components/dashboard/CreateProjectModal';
import { useToast } from '../components/ui/Toast';

export default function Dashboard() {
  const { user } = useAuthStore();
  const { projects, loading, fetchProjects, createProject, updateProject, deleteProject } = useProjectStore();
  const { addToast } = useToast();

  const [showCreate, setShowCreate] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showArchived, setShowArchived] = useState(false);

  useEffect(() => {
    if (user) fetchProjects(user.id);
  }, [user]);

  const filteredProjects = projects.filter(p => {
    if (!showArchived && p.archived) return false;
    if (showArchived && !p.archived) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return p.title.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q);
    }
    return true;
  });

  const handleCreate = async (data) => {
    try {
      await createProject({ ...data, user_id: user.id });
      addToast('Project created', 'success');
    } catch {
      addToast('Failed to create project', 'error');
    }
  };

  const handleEdit = async (data) => {
    try {
      await updateProject(editProject.id, data);
      setEditProject(null);
      addToast('Project updated', 'success');
    } catch {
      addToast('Failed to update project', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProject(id);
      addToast('Project deleted', 'success');
    } catch {
      addToast('Failed to delete project', 'error');
    }
  };

  const handleArchive = async (project) => {
    try {
      await updateProject(project.id, { archived: !project.archived });
      addToast(project.archived ? 'Project restored' : 'Project archived', 'success');
    } catch {
      addToast('Failed to update project', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Projects</h1>
          <p className="text-surface-400 text-sm mt-1">Manage your storyboard projects</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="px-4 py-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer border-none"
        >
          <IconPlus size={18} />
          New Project
        </button>
      </div>

      {/* Stats */}
      <div className="mb-6">
        <ProjectStats projectCount={projects.filter(p => !p.archived).length} />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <IconSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-9 pr-4 py-2 bg-surface-900 border border-surface-800 rounded-lg text-white text-sm focus:outline-none focus:border-primary-500 transition-colors"
          />
        </div>
        <button
          onClick={() => setShowArchived(!showArchived)}
          className={`px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer border-none flex items-center gap-1.5 ${
            showArchived
              ? 'bg-amber-600/20 text-amber-400'
              : 'bg-surface-900 text-surface-400 hover:text-white'
          }`}
        >
          <IconArchive size={16} />
          Archived
        </button>
      </div>

      {/* Projects grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full" />
        </div>
      ) : filteredProjects.length > 0 ? (
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProjects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={setEditProject}
              onDelete={handleDelete}
              onArchive={handleArchive}
            />
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-20">
          <p className="text-surface-500 text-lg mb-2">
            {searchQuery ? 'No matching projects' : showArchived ? 'No archived projects' : 'No projects yet'}
          </p>
          {!searchQuery && !showArchived && (
            <button
              onClick={() => setShowCreate(true)}
              className="text-primary-400 hover:text-primary-300 text-sm bg-transparent border-none cursor-pointer"
            >
              Create your first project
            </button>
          )}
        </div>
      )}

      {/* Modals */}
      <CreateProjectModal
        isOpen={showCreate}
        onClose={() => setShowCreate(false)}
        onSubmit={handleCreate}
      />
      {editProject && (
        <CreateProjectModal
          isOpen={!!editProject}
          onClose={() => setEditProject(null)}
          onSubmit={handleEdit}
          initialData={editProject}
        />
      )}
    </div>
  );
}
