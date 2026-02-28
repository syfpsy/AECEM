import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/ui/Layout';
import ErrorBoundary from './components/ui/ErrorBoundary';
import { ToastProvider } from './components/ui/Toast';
import RequireAuth from './components/auth/RequireAuth';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import ProjectLayout from './pages/ProjectLayout';
import StoryboardView from './pages/StoryboardView';
import CodexView from './pages/CodexView';
import SceneMapView from './pages/SceneMapView';
import ScriptView from './pages/ScriptView';
import TimelinePage from './pages/TimelinePage';
import ActivityPage from './pages/ActivityPage';
import SettingsView from './pages/SettingsView';
import useAuthStore from './stores/useAuthStore';

export default function App() {
  const { initialize } = useAuthStore();

  useEffect(() => {
    initialize();
  }, []);

  return (
    <ErrorBoundary>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route element={<Layout />}>
              <Route
                path="/"
                element={
                  <RequireAuth>
                    <Dashboard />
                  </RequireAuth>
                }
              />
              <Route
                path="/project/:projectId"
                element={
                  <RequireAuth>
                    <ProjectLayout />
                  </RequireAuth>
                }
              >
                <Route index element={<StoryboardView />} />
                <Route path="codex" element={<CodexView />} />
                <Route path="script" element={<ScriptView />} />
                <Route path="map" element={<SceneMapView />} />
                <Route path="timeline" element={<TimelinePage />} />
                <Route path="activity" element={<ActivityPage />} />
                <Route path="settings" element={<SettingsView />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </ErrorBoundary>
  );
}
