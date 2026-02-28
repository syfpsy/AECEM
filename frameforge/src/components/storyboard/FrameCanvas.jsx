import { Stage, Layer, Line, Rect, Circle, Transformer } from 'react-konva';
import { useState, useRef, useCallback, useEffect } from 'react';
import {
  IconPencil, IconRectangle, IconCircle, IconLine, IconPointer,
  IconEraser, IconArrowBackUp, IconArrowForwardUp, IconDeviceFloppy,
  IconX, IconPlus, IconTrash, IconEye, IconEyeOff, IconDownload,
  IconGrid4x4
} from '@tabler/icons-react';
import { CANVAS_TOOLS } from '../../utils/constants';
import { exportCanvasToImage } from '../../services/export';

const TOOL_CONFIG = [
  { tool: CANVAS_TOOLS.PENCIL, icon: IconPencil, label: 'Pencil' },
  { tool: CANVAS_TOOLS.LINE, icon: IconLine, label: 'Line' },
  { tool: CANVAS_TOOLS.RECT, icon: IconRectangle, label: 'Rectangle' },
  { tool: CANVAS_TOOLS.CIRCLE, icon: IconCircle, label: 'Circle' },
  { tool: CANVAS_TOOLS.SELECT, icon: IconPointer, label: 'Select' },
  { tool: CANVAS_TOOLS.ERASER, icon: IconEraser, label: 'Eraser' },
];

const COLOR_PALETTE = [
  '#000000', '#ffffff', '#ef4444', '#f97316', '#eab308',
  '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#6b7280',
];

export default function FrameCanvas({ frame, onSave, onClose }) {
  const [tool, setTool] = useState(CANVAS_TOOLS.PENCIL);
  const [color, setColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(3);
  const [fillEnabled, setFillEnabled] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [layers, setLayers] = useState(
    frame?.sketch_data?.layers || [{ id: 1, name: 'Layer 1', visible: true, objects: [] }]
  );
  const [selectedLayer, setSelectedLayer] = useState(0);
  const [selectedObjectId, setSelectedObjectId] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyStep, setHistoryStep] = useState(-1);
  const [stageScale, setStageScale] = useState(0.55);

  const stageRef = useRef();
  const isDrawing = useRef(false);
  const startPos = useRef(null);

  const canvasWidth = frame?.sketch_data?.width || 1920;
  const canvasHeight = frame?.sketch_data?.height || 1080;

  useEffect(() => {
    saveToHistory(layers);
  }, []);

  const saveToHistory = useCallback((newLayers) => {
    setHistory(prev => {
      const newHistory = prev.slice(0, historyStep + 1);
      newHistory.push(JSON.parse(JSON.stringify(newLayers)));
      return newHistory;
    });
    setHistoryStep(prev => prev + 1);
  }, [historyStep]);

  const undo = () => {
    if (historyStep > 0) {
      const newStep = historyStep - 1;
      setHistoryStep(newStep);
      setLayers(JSON.parse(JSON.stringify(history[newStep])));
    }
  };

  const redo = () => {
    if (historyStep < history.length - 1) {
      const newStep = historyStep + 1;
      setHistoryStep(newStep);
      setLayers(JSON.parse(JSON.stringify(history[newStep])));
    }
  };

  const handleMouseDown = (e) => {
    if (tool === CANVAS_TOOLS.SELECT) {
      const clickedOnEmpty = e.target === e.target.getStage();
      if (clickedOnEmpty) setSelectedObjectId(null);
      return;
    }

    isDrawing.current = true;
    const pos = e.target.getStage().getPointerPosition();
    const scaledPos = { x: pos.x / stageScale, y: pos.y / stageScale };
    startPos.current = scaledPos;

    if (tool === CANVAS_TOOLS.ERASER) return;

    const objId = Date.now();
    const baseProps = { id: objId, stroke: color, strokeWidth, fill: fillEnabled ? color : undefined };

    let newObject;
    if (tool === CANVAS_TOOLS.PENCIL) {
      newObject = { ...baseProps, type: 'line', points: [scaledPos.x, scaledPos.y], tension: 0.5, lineCap: 'round', lineJoin: 'round' };
    } else if (tool === CANVAS_TOOLS.LINE) {
      newObject = { ...baseProps, type: 'line', points: [scaledPos.x, scaledPos.y, scaledPos.x, scaledPos.y] };
    } else if (tool === CANVAS_TOOLS.RECT) {
      newObject = { ...baseProps, type: 'rect', x: scaledPos.x, y: scaledPos.y, width: 0, height: 0 };
    } else if (tool === CANVAS_TOOLS.CIRCLE) {
      newObject = { ...baseProps, type: 'circle', x: scaledPos.x, y: scaledPos.y, radius: 0 };
    }

    if (newObject) {
      setLayers(prev => {
        const updated = [...prev];
        updated[selectedLayer] = {
          ...updated[selectedLayer],
          objects: [...updated[selectedLayer].objects, newObject],
        };
        return updated;
      });
    }
  };

  const handleMouseMove = (e) => {
    if (!isDrawing.current) return;

    const pos = e.target.getStage().getPointerPosition();
    const scaledPos = { x: pos.x / stageScale, y: pos.y / stageScale };

    if (tool === CANVAS_TOOLS.ERASER) {
      setLayers(prev => {
        const updated = [...prev];
        const layer = updated[selectedLayer];
        updated[selectedLayer] = {
          ...layer,
          objects: layer.objects.filter(obj => {
            if (obj.type === 'line') {
              for (let i = 0; i < obj.points.length; i += 2) {
                const dx = obj.points[i] - scaledPos.x;
                const dy = obj.points[i + 1] - scaledPos.y;
                if (Math.sqrt(dx * dx + dy * dy) < 20) return false;
              }
            } else {
              const dx = (obj.x || 0) - scaledPos.x;
              const dy = (obj.y || 0) - scaledPos.y;
              if (Math.sqrt(dx * dx + dy * dy) < 30) return false;
            }
            return true;
          }),
        };
        return updated;
      });
      return;
    }

    setLayers(prev => {
      const updated = JSON.parse(JSON.stringify(prev));
      const objects = updated[selectedLayer].objects;
      if (objects.length === 0) return prev;
      const lastObj = objects[objects.length - 1];

      if (tool === CANVAS_TOOLS.PENCIL) {
        lastObj.points = [...lastObj.points, scaledPos.x, scaledPos.y];
      } else if (tool === CANVAS_TOOLS.LINE) {
        lastObj.points = [startPos.current.x, startPos.current.y, scaledPos.x, scaledPos.y];
      } else if (tool === CANVAS_TOOLS.RECT) {
        lastObj.width = scaledPos.x - startPos.current.x;
        lastObj.height = scaledPos.y - startPos.current.y;
      } else if (tool === CANVAS_TOOLS.CIRCLE) {
        const dx = scaledPos.x - startPos.current.x;
        const dy = scaledPos.y - startPos.current.y;
        lastObj.radius = Math.sqrt(dx * dx + dy * dy);
      }

      return updated;
    });
  };

  const handleMouseUp = () => {
    if (isDrawing.current) {
      isDrawing.current = false;
      saveToHistory(layers);
    }
  };

  const addLayer = () => {
    const newLayer = { id: Date.now(), name: `Layer ${layers.length + 1}`, visible: true, objects: [] };
    const newLayers = [...layers, newLayer];
    setLayers(newLayers);
    setSelectedLayer(newLayers.length - 1);
    saveToHistory(newLayers);
  };

  const deleteLayer = (index) => {
    if (layers.length === 1) return;
    const newLayers = layers.filter((_, i) => i !== index);
    setLayers(newLayers);
    setSelectedLayer(Math.min(selectedLayer, newLayers.length - 1));
    saveToHistory(newLayers);
  };

  const toggleLayerVisibility = (index) => {
    const newLayers = [...layers];
    newLayers[index] = { ...newLayers[index], visible: !newLayers[index].visible };
    setLayers(newLayers);
  };

  const handleSave = () => {
    onSave({ layers, width: canvasWidth, height: canvasHeight });
  };

  const handleExportImage = (format) => {
    exportCanvasToImage(stageRef, format);
  };

  return (
    <div className="fixed inset-0 bg-surface-950 z-50 flex">
      {/* Left toolbar */}
      <div className="w-60 bg-surface-900 border-r border-surface-800 flex flex-col overflow-y-auto">
        <div className="p-3 border-b border-surface-800">
          <h3 className="font-semibold text-white text-sm">Canvas Tools</h3>
        </div>

        {/* Tools */}
        <div className="p-3 space-y-3">
          <div className="grid grid-cols-3 gap-1.5">
            {TOOL_CONFIG.map(({ tool: t, icon: Icon, label }) => (
              <button
                key={t}
                onClick={() => setTool(t)}
                title={label}
                className={`p-2.5 rounded-lg transition-colors cursor-pointer border-none flex items-center justify-center ${
                  tool === t
                    ? 'bg-primary-600 text-white'
                    : 'bg-surface-800 text-surface-400 hover:text-white hover:bg-surface-700'
                }`}
              >
                <Icon size={18} />
              </button>
            ))}
          </div>

          {/* Color */}
          <div>
            <label className="block text-xs text-surface-400 mb-1.5">Color</label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {COLOR_PALETTE.map(c => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-6 h-6 rounded-md cursor-pointer border-2 transition-colors ${
                    color === c ? 'border-primary-400 scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full h-8 rounded cursor-pointer"
            />
          </div>

          {/* Stroke width */}
          <div>
            <label className="block text-xs text-surface-400 mb-1.5">
              Stroke: {strokeWidth}px
            </label>
            <input
              type="range"
              min="1"
              max="30"
              value={strokeWidth}
              onChange={(e) => setStrokeWidth(parseInt(e.target.value))}
              className="w-full accent-primary-500"
            />
          </div>

          {/* Fill toggle */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={fillEnabled}
              onChange={(e) => setFillEnabled(e.target.checked)}
              className="accent-primary-500"
            />
            <span className="text-xs text-surface-300">Fill shapes</span>
          </label>

          {/* Grid toggle */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showGrid}
              onChange={(e) => setShowGrid(e.target.checked)}
              className="accent-primary-500"
            />
            <span className="text-xs text-surface-300 flex items-center gap-1">
              <IconGrid4x4 size={12} /> Show Grid
            </span>
          </label>
        </div>

        {/* Layers */}
        <div className="p-3 border-t border-surface-800 flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold text-surface-400">Layers</h4>
            <button onClick={addLayer} className="text-primary-400 hover:text-primary-300 bg-transparent border-none cursor-pointer">
              <IconPlus size={14} />
            </button>
          </div>
          <div className="space-y-1">
            {layers.map((layer, index) => (
              <div
                key={layer.id}
                onClick={() => setSelectedLayer(index)}
                className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer text-xs transition-colors ${
                  selectedLayer === index ? 'bg-primary-600/20 text-primary-300' : 'text-surface-400 hover:bg-surface-800'
                }`}
              >
                <button
                  onClick={(e) => { e.stopPropagation(); toggleLayerVisibility(index); }}
                  className="bg-transparent border-none cursor-pointer text-surface-500 hover:text-white p-0"
                >
                  {layer.visible ? <IconEye size={12} /> : <IconEyeOff size={12} />}
                </button>
                <span className="flex-1 truncate">{layer.name}</span>
                <span className="text-surface-600 text-[10px]">{layer.objects.length}</span>
                {layers.length > 1 && (
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteLayer(index); }}
                    className="bg-transparent border-none cursor-pointer text-red-500 hover:text-red-400 p-0"
                  >
                    <IconTrash size={12} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="p-3 border-t border-surface-800 space-y-1.5">
          <div className="flex gap-1.5">
            <button
              onClick={undo}
              disabled={historyStep <= 0}
              className="flex-1 py-2 bg-surface-800 hover:bg-surface-700 disabled:opacity-30 text-white rounded-lg text-xs transition-colors cursor-pointer border-none flex items-center justify-center gap-1"
            >
              <IconArrowBackUp size={14} /> Undo
            </button>
            <button
              onClick={redo}
              disabled={historyStep >= history.length - 1}
              className="flex-1 py-2 bg-surface-800 hover:bg-surface-700 disabled:opacity-30 text-white rounded-lg text-xs transition-colors cursor-pointer border-none flex items-center justify-center gap-1"
            >
              <IconArrowForwardUp size={14} /> Redo
            </button>
          </div>
          <div className="flex gap-1.5">
            <button
              onClick={() => handleExportImage('png')}
              className="flex-1 py-2 bg-surface-800 hover:bg-surface-700 text-white rounded-lg text-xs transition-colors cursor-pointer border-none flex items-center justify-center gap-1"
            >
              <IconDownload size={14} /> PNG
            </button>
            <button
              onClick={() => handleExportImage('jpg')}
              className="flex-1 py-2 bg-surface-800 hover:bg-surface-700 text-white rounded-lg text-xs transition-colors cursor-pointer border-none flex items-center justify-center gap-1"
            >
              <IconDownload size={14} /> JPG
            </button>
          </div>
          <button
            onClick={handleSave}
            className="w-full py-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer border-none flex items-center justify-center gap-1.5"
          >
            <IconDeviceFloppy size={16} /> Save & Close
          </button>
          <button
            onClick={onClose}
            className="w-full py-2 bg-surface-800 hover:bg-surface-700 text-surface-300 rounded-lg text-xs transition-colors cursor-pointer border-none flex items-center justify-center gap-1"
          >
            <IconX size={14} /> Cancel
          </button>
        </div>
      </div>

      {/* Canvas area */}
      <div className="flex-1 bg-surface-950 flex items-center justify-center overflow-hidden">
        <div className="relative">
          {/* Zoom controls */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-surface-900/90 rounded-lg px-3 py-1.5 border border-surface-700">
            <button
              onClick={() => setStageScale(s => Math.max(0.1, s - 0.1))}
              className="text-surface-400 hover:text-white bg-transparent border-none cursor-pointer text-sm"
            >
              -
            </button>
            <span className="text-xs text-surface-300 w-12 text-center">
              {Math.round(stageScale * 100)}%
            </span>
            <button
              onClick={() => setStageScale(s => Math.min(2, s + 0.1))}
              className="text-surface-400 hover:text-white bg-transparent border-none cursor-pointer text-sm"
            >
              +
            </button>
          </div>

          <Stage
            ref={stageRef}
            width={canvasWidth * stageScale}
            height={canvasHeight * stageScale}
            scaleX={stageScale}
            scaleY={stageScale}
            onMouseDown={handleMouseDown}
            onMousemove={handleMouseMove}
            onMouseup={handleMouseUp}
            onTouchStart={handleMouseDown}
            onTouchMove={handleMouseMove}
            onTouchEnd={handleMouseUp}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '4px',
              boxShadow: '0 0 40px rgba(0,0,0,0.5)',
              cursor: tool === CANVAS_TOOLS.SELECT ? 'default'
                : tool === CANVAS_TOOLS.ERASER ? 'crosshair'
                : 'crosshair',
            }}
          >
            {/* Grid layer */}
            {showGrid && (
              <Layer>
                {Array.from({ length: Math.ceil(canvasWidth / 50) + 1 }).map((_, i) => (
                  <Line key={`gv${i}`} points={[i * 50, 0, i * 50, canvasHeight]} stroke="#e0e0e0" strokeWidth={0.5} />
                ))}
                {Array.from({ length: Math.ceil(canvasHeight / 50) + 1 }).map((_, i) => (
                  <Line key={`gh${i}`} points={[0, i * 50, canvasWidth, i * 50]} stroke="#e0e0e0" strokeWidth={0.5} />
                ))}
              </Layer>
            )}

            {/* Drawing layers */}
            {layers.map((layer) => (
              layer.visible && (
                <Layer key={layer.id}>
                  {layer.objects.map((obj, objIndex) => {
                    const key = `${layer.id}-${obj.id || objIndex}`;
                    if (obj.type === 'line') {
                      return (
                        <Line
                          key={key}
                          points={obj.points}
                          stroke={obj.stroke}
                          strokeWidth={obj.strokeWidth}
                          tension={obj.tension || 0}
                          lineCap={obj.lineCap || 'round'}
                          lineJoin={obj.lineJoin || 'round'}
                          globalCompositeOperation="source-over"
                        />
                      );
                    }
                    if (obj.type === 'rect') {
                      return (
                        <Rect
                          key={key}
                          x={obj.x}
                          y={obj.y}
                          width={obj.width}
                          height={obj.height}
                          stroke={obj.stroke}
                          strokeWidth={obj.strokeWidth}
                          fill={obj.fill}
                          draggable={tool === CANVAS_TOOLS.SELECT}
                        />
                      );
                    }
                    if (obj.type === 'circle') {
                      return (
                        <Circle
                          key={key}
                          x={obj.x}
                          y={obj.y}
                          radius={obj.radius}
                          stroke={obj.stroke}
                          strokeWidth={obj.strokeWidth}
                          fill={obj.fill}
                          draggable={tool === CANVAS_TOOLS.SELECT}
                        />
                      );
                    }
                    return null;
                  })}
                </Layer>
              )
            ))}
          </Stage>
        </div>
      </div>
    </div>
  );
}
