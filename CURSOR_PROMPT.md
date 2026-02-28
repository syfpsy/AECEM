# FrameForge - Cursor Continuation Prompt

> **Copy everything below this line and paste it into Cursor as your next prompt.**

---

# Continue Building FrameForge - Professional Storyboarding Platform

You are continuing development of **FrameForge**, a React storyboarding app located at `frameforge/`. The foundation is complete and the project builds successfully. Your job is to **finish, polish, and harden** the application.

## Current Tech Stack
- React 19 + Vite 7 + Tailwind CSS 4 (v4 uses `@import "tailwindcss"` + `@theme` blocks, NOT a tailwind.config.js)
- Zustand 5 (state management, 7 stores)
- Supabase (auth + PostgreSQL + realtime)
- Konva + react-konva (canvas drawing)
- TipTap (rich text script editor)
- Framer Motion (animations)
- jsPDF + html2canvas (PDF export)
- @tabler/icons-react (icons)
- HashRouter for GitHub Pages compatibility

## What's Already Built & Working
- **Auth**: Login/signup (email + Google OAuth), session persistence, RequireAuth guard
- **Dashboard**: Project CRUD, archiving, search, stats cards
- **Storyboard**: Kanban board + sequence view, scene columns, frame cards, drag-and-drop, frame editor sidebar, status workflow (draft→sketch→revision→approved)
- **Drawing Canvas**: Konva-based with pencil/line/rect/circle/select/eraser, layers, color palette, stroke width, fill toggle, undo/redo, grid, zoom, export to image
- **Codex**: Entity CRUD (characters/environments/props/effects), type filtering, search, usage stats, gallery cards
- **Script Editor**: TipTap rich text per-scene, dialogue extraction tab, script export
- **Scene Map**: Draggable node graph, scene connections with transition types, zoom controls, auto-layout
- **Timeline**: Duration-based visual timeline + frame selection
- **Comments**: Per-frame comment threads, add/delete comments
- **Activity Feed**: Action history display
- **Settings**: Theme, defaults, FPS, aspect ratio, keyboard shortcuts reference, PDF export
- **UI Library**: Modal, Toast, Tabs, Dropdown, ConfirmDialog, ErrorBoundary, Sidebar
- **Deployment**: GitHub Actions workflow for GitHub Pages, code splitting (6 vendor chunks)
- **SQL Schema**: `supabase-schema.sql` with 7 tables, RLS policies, indexes, realtime publication

## What Needs to Be Done (Priority Order)

### 1. CRITICAL - Wire Up Real-time Collaboration
The `src/hooks/useRealtime.js` hook exists but is **empty/minimal**. Implement it properly:
```javascript
// In useRealtime.js - subscribe to Supabase postgres_changes for:
// - frames table changes (INSERT, UPDATE, DELETE) filtered by project_id
// - scenes table changes filtered by project_id
// - entities table changes filtered by project_id
// - comments table changes filtered by frame_id
// When changes come in, update the corresponding Zustand stores
```
Then integrate `useRealtime` into `ProjectLayout.jsx` so all child views get live updates.

### 2. CRITICAL - Integrate Keyboard Shortcuts
The `useKeyboardShortcuts.js` hook and `KEYBOARD_SHORTCUTS` constants exist but are **not wired into components**. Wire them up:
- `Ctrl+Z` / `Ctrl+Shift+Z` → undo/redo in canvas
- `Ctrl+S` → save current frame/scene
- `Delete` → delete selected frame(s)
- `Ctrl+D` → duplicate selected frame
- `Ctrl+N` → new frame in current scene
- `←`/`→` → navigate between frames
- `Escape` → close modals/canvas/deselect

Add the hook to `StoryboardView.jsx` and `FrameCanvas.jsx`.

### 3. HIGH - Implement Auto-save
Settings store has `autoSaveInterval` but nothing uses it. Add auto-save logic:
- In `FrameEditor.jsx`: auto-save frame metadata changes (already has debounced save at 800ms, verify it works)
- In `ScriptEditor.jsx`: auto-save script content on editor changes
- In `FrameCanvas.jsx`: optional auto-save for sketch data at configured interval
- Show a subtle "Saved" indicator in the UI

### 4. HIGH - Complete Reference Image Upload
`ReferenceImageUpload.jsx` exists but isn't fully integrated:
- Wire it into `EntityEditor.jsx` for codex entities
- Implement `src/services/storage.js` for Supabase Storage bucket uploads
- Store URLs in the entity's `reference_images` array
- Display thumbnails in `EntityCard.jsx` and `EntityGallery.jsx`

### 5. HIGH - Improve Activity Logging
Activity logging is passive. Make it automatic:
- In `useStoryboardStore.js`: log activity when creating/updating/deleting scenes and frames
- In `useCodexStore.js`: log activity when creating/updating/deleting entities
- In `useScriptStore.js`: log activity when updating scripts
- Show real user emails/names in `ActivityPage.jsx` instead of the current "User" placeholder

### 6. MEDIUM - Add @Mentions to Comments
`MentionPicker.jsx` exists but isn't integrated:
- In `CommentInput.jsx`: detect `@` typing and show MentionPicker
- Store mentioned user IDs in the comment's `mentions` array
- Highlight @mentions in `CommentThread.jsx`

### 7. MEDIUM - Add Frame Entity Linking
The frames table has an `entities` UUID array column but the UI doesn't use it:
- In `FrameEditor.jsx`: add an "Entities" section showing linked entities with an "Add Entity" button
- Allow selecting from the project's codex entities
- In `CodexView.jsx`: show which frames each entity appears in
- In `EntityFilter.jsx`: filter frames by entity

### 8. MEDIUM - Add Version History
- Track changes to frames (store previous versions of sketch_data/metadata)
- Add a "History" tab or panel in `FrameEditor.jsx`
- Allow reverting to previous versions
- This could use a separate `frame_versions` table or JSONB array

### 9. LOW - Performance Optimization
- Add virtualization (react-window or react-virtualized) for large frame lists
- Lazy load the canvas component (dynamic import)
- Lazy load the TipTap editor
- Add pagination to the activity feed
- Compress sketch_data JSON before saving

### 10. LOW - Testing
- Set up Vitest
- Write unit tests for stores (useStoryboardStore, useCodexStore, etc.)
- Write component tests for key UI (FrameCard, SceneColumn, EntityEditor)
- Write integration tests for the canvas drawing flow

## File Reference

### Stores (Zustand)
- `src/stores/useAuthStore.js` - Auth state + Supabase auth methods
- `src/stores/useProjectStore.js` - Projects CRUD
- `src/stores/useStoryboardStore.js` - Scenes + Frames CRUD, selection, reordering
- `src/stores/useCodexStore.js` - Entities CRUD, filtering
- `src/stores/useScriptStore.js` - Script content per scene
- `src/stores/useSettingsStore.js` - App preferences (localStorage persisted)
- `src/stores/useActivityStore.js` - Activity feed

### Services
- `src/services/supabase.js` - Supabase client (reads from VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)
- `src/services/api.js` - All table CRUD: projectsApi, scenesApi, framesApi, entitiesApi, commentsApi, connectionsApi, activityApi
- `src/services/export.js` - PDF export + canvas image export
- `src/services/storage.js` - **Needs implementation** for Supabase Storage

### Key Components
- `src/components/storyboard/FrameCanvas.jsx` - Full Konva drawing canvas
- `src/components/storyboard/FrameEditor.jsx` - Frame metadata editor sidebar
- `src/components/storyboard/SceneColumn.jsx` - Kanban scene column with frame cards
- `src/components/script/ScriptEditor.jsx` - TipTap rich text editor
- `src/components/map/MapCanvas.jsx` - Scene flow diagram
- `src/components/codex/EntityEditor.jsx` - Entity create/edit modal

### Pages
- `src/pages/StoryboardView.jsx` - Main storyboard page (kanban + sequence modes)
- `src/pages/CodexView.jsx` - Entity management page
- `src/pages/ScriptView.jsx` - Script editor + dialogue extractor
- `src/pages/SceneMapView.jsx` - Scene relationship map
- `src/pages/TimelinePage.jsx` - Timeline view wrapper
- `src/pages/ActivityPage.jsx` - Activity feed + comment threads
- `src/pages/SettingsView.jsx` - Settings page

## Important Notes
- **Tailwind CSS 4**: Uses `@import "tailwindcss"` in CSS, NOT a tailwind.config.js. Custom colors are defined via `@theme` block in `src/index.css` (surface-50 through surface-950, primary-50 through primary-900).
- **HashRouter**: The app uses HashRouter (not BrowserRouter) for GitHub Pages compatibility. All internal links use paths like `/project/:id/codex`.
- **No .env file committed**: The app needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables. See `.env.example`.
- **SQL schema**: `supabase-schema.sql` has the complete database schema with RLS policies. Run it in Supabase SQL Editor.
- **Build command**: `cd frameforge && npx vite build` (optionally `--base=/AECEM/` for GitHub Pages)

## Style Guidelines
- Dark theme (surface-950 background, surface-900 cards, surface-800 borders)
- Primary blue (primary-500 through primary-700 for buttons/accents)
- Small text sizes (text-xs, text-sm) with clean spacing
- Tabler icons throughout (import from `@tabler/icons-react`)
- Framer Motion for transitions (layout animations, modal enter/exit)
- No emojis in the UI (use icons instead)
- Keep components focused and under 200 lines where possible

Start with the **real-time collaboration** (item 1) and **keyboard shortcuts** (item 2) as they have the highest impact on user experience.
