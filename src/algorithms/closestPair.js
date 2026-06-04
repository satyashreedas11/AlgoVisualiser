/**
 * Closest Pair of Points using Divide & Conquer
 * Sorts points, splits by x-coordinate, recursively finds closest pair in each half,
 * then checks the strip around the dividing line.
 */

export function generateClosestPairSteps(numPoints) {
  const steps = [];
  let nextNodeId = 1;
  const n = numPoints || 16;

  // Generate random 2D points
  const points = Array.from({ length: n }, (_, i) => ({
    id: i,
    x: Math.floor(Math.random() * 400) + 50,
    y: Math.floor(Math.random() * 300) + 50
  }));

  function dist(p1, p2) {
    return Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
  }

  function buildTree(level, label) {
    return {
      id: `node-${nextNodeId++}`,
      label,
      level,
      children: []
    };
  }

  const rootTree = buildTree(0, `P(${n})`);

  // Sort by x
  points.sort((a, b) => a.x - b.x);

  // Flatten points into a representable array for bar chart fallback
  const flatArray = points.map(p => p.x);

  steps.push({
    array: flatArray,
    points,
    closestPair: null,
    highlightIndices: [],
    swapIndices: [],
    sortedIndices: [],
    phase: "Initial",
    description: `Starting Closest Pair of Points. ${n} points sorted by x-coordinate.`,
    activeNodeId: rootTree.id
  });

  function closestPair(pts, treeNode) {
    const sz = pts.length;

    if (sz <= 3) {
      let best = Infinity;
      let bestPair = [0, 1];
      for (let i = 0; i < sz; i++) {
        for (let j = i + 1; j < sz; j++) {
          const d = dist(pts[i], pts[j]);
          if (d < best) {
            best = d;
            bestPair = [pts[i].id, pts[j].id];
          }
        }
      }

      steps.push({
        array: flatArray,
        highlightIndices: bestPair,
        swapIndices: [],
        sortedIndices: [],
        phase: "Base Case",
        description: `Base case with ${sz} points. Brute-force closest distance = ${best.toFixed(2)}.`,
        activeNodeId: treeNode.id
      });

      return { dist: best, pair: bestPair };
    }

    const mid = Math.floor(sz / 2);
    const midPoint = pts[mid];

    steps.push({
      array: flatArray,
      highlightIndices: [pts[0].id, pts[sz - 1].id],
      swapIndices: [midPoint.id],
      sortedIndices: [],
      phase: "Divide",
      description: `Dividing ${sz} points at x=${midPoint.x}. Left: ${mid} points, Right: ${sz - mid} points.`,
      activeNodeId: treeNode.id
    });

    const leftNode = buildTree(treeNode.level + 1, `L(${mid})`);
    const rightNode = buildTree(treeNode.level + 1, `R(${sz - mid})`);
    treeNode.children.push(leftNode);
    treeNode.children.push(rightNode);

    const leftResult = closestPair(pts.slice(0, mid), leftNode);
    const rightResult = closestPair(pts.slice(mid), rightNode);

    let delta = Math.min(leftResult.dist, rightResult.dist);
    let bestResult = leftResult.dist <= rightResult.dist ? leftResult : rightResult;

    // Build strip
    const strip = pts.filter(p => Math.abs(p.x - midPoint.x) < delta);
    strip.sort((a, b) => a.y - b.y);

    steps.push({
      array: flatArray,
      highlightIndices: strip.map(p => p.id),
      swapIndices: [],
      sortedIndices: [],
      phase: "Combine",
      description: `Checking strip of width 2δ=${(2 * delta).toFixed(2)} around x=${midPoint.x}. ${strip.length} points in strip.`,
      activeNodeId: treeNode.id
    });

    for (let i = 0; i < strip.length; i++) {
      for (let j = i + 1; j < strip.length && (strip[j].y - strip[i].y) < delta; j++) {
        const d = dist(strip[i], strip[j]);
        if (d < delta) {
          delta = d;
          bestResult = { dist: d, pair: [strip[i].id, strip[j].id] };
        }
      }
    }

    steps.push({
      array: flatArray,
      highlightIndices: bestResult.pair,
      swapIndices: [],
      sortedIndices: [],
      phase: "Combine",
      description: `Closest pair in this region: distance = ${bestResult.dist.toFixed(2)}.`,
      activeNodeId: treeNode.id
    });

    return bestResult;
  }

  const result = closestPair(points, rootTree);

  steps.push({
    array: flatArray,
    highlightIndices: result.pair,
    swapIndices: [],
    sortedIndices: result.pair,
    phase: "Complete",
    description: `Closest pair found! Distance = ${result.dist.toFixed(2)} between points ${result.pair[0]} and ${result.pair[1]}.`,
    activeNodeId: rootTree.id
  });

  return { steps, treeData: rootTree };
}
