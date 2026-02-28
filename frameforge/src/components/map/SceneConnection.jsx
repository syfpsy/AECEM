export default function SceneConnection({ from, to, transition = 'cut', selected, onClick }) {
  if (!from || !to) return null;

  const fromCenter = { x: from.x + 80, y: from.y + 25 };
  const toCenter = { x: to.x + 80, y: to.y + 25 };

  const midX = (fromCenter.x + toCenter.x) / 2;
  const midY = (fromCenter.y + toCenter.y) / 2;

  const path = `M ${fromCenter.x} ${fromCenter.y} Q ${midX} ${fromCenter.y} ${midX} ${midY} Q ${midX} ${toCenter.y} ${toCenter.x} ${toCenter.y}`;

  return (
    <g onClick={onClick} className="cursor-pointer">
      <path
        d={path}
        fill="none"
        stroke={selected ? '#3b82f6' : '#475569'}
        strokeWidth={selected ? 3 : 2}
        markerEnd="url(#arrowhead)"
      />
      {/* Transition label */}
      <text
        x={midX}
        y={midY - 8}
        textAnchor="middle"
        fill="#94a3b8"
        fontSize={10}
        className="pointer-events-none select-none"
      >
        {transition}
      </text>
    </g>
  );
}
