// Auto-layout utility for scene map
export function autoLayout(scenes, connections) {
  const positions = {};
  const visited = new Set();
  const adjList = {};

  // Build adjacency list
  scenes.forEach(s => { adjList[s.id] = []; });
  connections.forEach(c => {
    if (adjList[c.from_scene_id]) {
      adjList[c.from_scene_id].push(c.to_scene_id);
    }
  });

  // Find root nodes (no incoming)
  const incoming = new Set(connections.map(c => c.to_scene_id));
  const roots = scenes.filter(s => !incoming.has(s.id));
  if (roots.length === 0 && scenes.length > 0) roots.push(scenes[0]);

  // BFS layout
  let col = 0;
  const queue = roots.map(r => ({ id: r.id, depth: 0 }));
  const depthCount = {};

  while (queue.length > 0) {
    const { id, depth } = queue.shift();
    if (visited.has(id)) continue;
    visited.add(id);

    depthCount[depth] = (depthCount[depth] || 0);
    positions[id] = {
      x: 80 + depth * 260,
      y: 80 + depthCount[depth] * 140,
    };
    depthCount[depth]++;

    (adjList[id] || []).forEach(nextId => {
      if (!visited.has(nextId)) {
        queue.push({ id: nextId, depth: depth + 1 });
      }
    });
  }

  // Place any unvisited nodes
  let orphanCol = 0;
  scenes.forEach(s => {
    if (!visited.has(s.id)) {
      positions[s.id] = {
        x: 80 + orphanCol * 260,
        y: 80 + (Object.keys(depthCount).length) * 140,
      };
      orphanCol++;
    }
  });

  return positions;
}
