export const APP_NAME = 'FrameForge';

export const TRANSITION_TYPES = [
  { value: 'cut', label: 'Cut' },
  { value: 'dissolve', label: 'Dissolve' },
  { value: 'fade', label: 'Fade' },
  { value: 'wipe', label: 'Wipe' },
  { value: 'iris', label: 'Iris' },
];

export const CANVAS_TOOLS = {
  PENCIL: 'pencil',
  BRUSH: 'brush',
  RECT: 'rect',
  CIRCLE: 'circle',
  LINE: 'line',
  SELECT: 'select',
  ERASER: 'eraser',
};

export const DEFAULT_SETTINGS = {
  theme: 'dark',
  defaultFrameDuration: 3000,
  canvasWidth: 1920,
  canvasHeight: 1080,
  autoSaveInterval: 30000,
  exportQuality: 0.95,
  showGrid: false,
  gridSize: 50,
};

export const KEYBOARD_SHORTCUTS = {
  'Ctrl+Z': 'Undo',
  'Ctrl+Shift+Z': 'Redo',
  'Ctrl+S': 'Save',
  'Ctrl+N': 'New Frame',
  'Delete': 'Delete Selected',
  'Ctrl+D': 'Duplicate Frame',
  'Ctrl+E': 'Export',
  'Space': 'Play/Pause',
  '[': 'Previous Frame',
  ']': 'Next Frame',
};
