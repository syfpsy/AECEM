-- FrameForge Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Projects Table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  fps INTEGER DEFAULT 24,
  aspect_ratio TEXT DEFAULT '16:9',
  thumbnail_url TEXT,
  archived BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Scenes Table
CREATE TABLE scenes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  sequence_number INTEGER NOT NULL,
  script_content JSONB,
  duration_ms INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Frames Table
CREATE TABLE frames (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scene_id UUID REFERENCES scenes(id) ON DELETE CASCADE NOT NULL,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  sequence_number INTEGER NOT NULL,
  action_description TEXT DEFAULT '',
  dialogue TEXT,
  camera_notes TEXT,
  duration_ms INTEGER DEFAULT 3000,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sketch', 'revision', 'approved')),
  sketch_data JSONB,
  entities UUID[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Entities Table (Codex)
CREATE TABLE entities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('character', 'environment', 'prop', 'effect')),
  name TEXT NOT NULL,
  description TEXT,
  appearance_notes TEXT,
  metadata JSONB,
  reference_images TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Comments Table
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  frame_id UUID REFERENCES frames(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  mentions UUID[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Scene Connections Table (for Scene Map)
CREATE TABLE scene_connections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
  from_scene_id UUID REFERENCES scenes(id) ON DELETE CASCADE NOT NULL,
  to_scene_id UUID REFERENCES scenes(id) ON DELETE CASCADE NOT NULL,
  transition_type TEXT DEFAULT 'cut',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Activity Log Table
CREATE TABLE activity_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  action_type TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id UUID NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_scenes_project_id ON scenes(project_id);
CREATE INDEX idx_scenes_sequence ON scenes(project_id, sequence_number);
CREATE INDEX idx_frames_scene_id ON frames(scene_id);
CREATE INDEX idx_frames_project_id ON frames(project_id);
CREATE INDEX idx_frames_sequence ON frames(scene_id, sequence_number);
CREATE INDEX idx_entities_project_id ON entities(project_id);
CREATE INDEX idx_entities_type ON entities(project_id, entity_type);
CREATE INDEX idx_comments_frame_id ON comments(frame_id);
CREATE INDEX idx_connections_project_id ON scene_connections(project_id);
CREATE INDEX idx_activity_project_id ON activity_log(project_id);
CREATE INDEX idx_activity_created ON activity_log(project_id, created_at DESC);

-- Row Level Security (RLS) Policies
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE scenes ENABLE ROW LEVEL SECURITY;
ALTER TABLE frames ENABLE ROW LEVEL SECURITY;
ALTER TABLE entities ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE scene_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log ENABLE ROW LEVEL SECURITY;

-- Projects: Users can CRUD their own projects
CREATE POLICY "Users manage own projects" ON projects
  FOR ALL USING (auth.uid() = user_id);

-- Scenes: Users can CRUD scenes in their projects
CREATE POLICY "Users manage own scenes" ON scenes
  FOR ALL USING (
    project_id IN (SELECT id FROM projects WHERE user_id = auth.uid())
  );

-- Frames: Users can CRUD frames in their projects
CREATE POLICY "Users manage own frames" ON frames
  FOR ALL USING (
    project_id IN (SELECT id FROM projects WHERE user_id = auth.uid())
  );

-- Entities: Users can CRUD entities in their projects
CREATE POLICY "Users manage own entities" ON entities
  FOR ALL USING (
    project_id IN (SELECT id FROM projects WHERE user_id = auth.uid())
  );

-- Comments: Users can CRUD their own comments
CREATE POLICY "Users manage own comments" ON comments
  FOR ALL USING (auth.uid() = user_id);

-- Comments: Users can read comments on frames in their projects
CREATE POLICY "Users read project comments" ON comments
  FOR SELECT USING (
    frame_id IN (
      SELECT f.id FROM frames f
      JOIN projects p ON f.project_id = p.id
      WHERE p.user_id = auth.uid()
    )
  );

-- Scene Connections: Users can manage connections in their projects
CREATE POLICY "Users manage own connections" ON scene_connections
  FOR ALL USING (
    project_id IN (SELECT id FROM projects WHERE user_id = auth.uid())
  );

-- Activity Log: Users can read/write activity for their projects
CREATE POLICY "Users manage own activity" ON activity_log
  FOR ALL USING (
    project_id IN (SELECT id FROM projects WHERE user_id = auth.uid())
  );

-- Enable Realtime for key tables
ALTER PUBLICATION supabase_realtime ADD TABLE frames;
ALTER PUBLICATION supabase_realtime ADD TABLE scenes;
ALTER PUBLICATION supabase_realtime ADD TABLE entities;
ALTER PUBLICATION supabase_realtime ADD TABLE comments;
