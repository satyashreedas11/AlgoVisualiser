/**
 * Convex Hull using Divide & Conquer (simplified merge approach)
 * Sorts points by x, recursively finds hull of each half, then merges the hulls.
 */

export function generateConvexHullSteps(numPoints) {
  const steps = [];
  let nextNodeId = 1;
  const n = numPoints || 16;

  const points = Array.from({ length: n }, (_, i) => ({
    id: i,
    x: Math.floor(Math.random() * 400) + 50,
    y: Math.floor(Math.random() * 300) + 50
  }));

  function buildTree(level, label) {
    return {
      id: `node-${nextNodeId++}`,
      label,
      level,
      children: []
    };
  }

  const rootTree = buildTree(0, `H(${n})`);

  points.sort((a, b) => a.x - b.x || a.y - b.y);
  const flatArray = points.map(p => p.x);

  steps.push({
    array: flatArray,
    points,
    hull: [],
    highlightIndices: [],
    swapIndices: [],
    sortedIndices: [],
    phase: "Initial",
    description: `Starting Convex Hull (D&C). ${n} points sorted by x-coordinate.`,
    activeNodeId: rootTree.id
  });

  // Cross product of vectors OA × OB
  function cross(O, A, B) {
    return (A.x - O.x) * (B.y - O.y) - (A.y - O.y) * (B.x - O.x);
  }

  // Simple monotone chain for base cases
  function baseHull(pts) {
    if (pts.length <= 1) return [...pts];
    pts.sort((a, b) => a.x - b.x || a.y - b.y);
    const lower = [];
    for (const p of pts) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0)
        lower.pop();
      lower.push(p);
    }
    const upper = [];
    for (let i = pts.length - 1; i >= 0; i--) {
      const p = pts[i];
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0)
        upper.pop();
      upper.push(p);
    }
    upper.pop();
    lower.pop();
    return lower.concat(upper);
  }

  // Merge two sorted hulls
  function mergeHulls(leftHull, rightHull) {
    const allPts = [...leftHull, ...rightHull];
    return baseHull(allPts);
  }

  function convexHull(pts, treeNode) {
    const sz = pts.length;

    if (sz <= 5) {
      const hull = baseHull(pts);
      steps.push({
        array: flatArray,
        highlightIndices: hull.map(p => p.id),
        swapIndices: [],
        sortedIndices: [],
        phase: "Base Case",
        description: `Base case with ${sz} points. Computed hull with ${hull.length} vertices.`,
        activeNodeId: treeNode.id
      });
      return hull;
    }

    const mid = Math.floor(sz / 2);

    steps.push({
      array: flatArray,
      highlightIndices: [pts[0].id, pts[sz - 1].id],
      swapIndices: [pts[mid].id],
      sortedIndices: [],
      phase: "Divide",
      description: `Dividing ${sz} points at index ${mid}. Left: ${mid} points, Right: ${sz - mid} points.`,
      activeNodeId: treeNode.id
    });

    const leftNode = buildTree(treeNode.level + 1, `L(${mid})`);
    const rightNode = buildTree(treeNode.level + 1, `R(${sz - mid})`);
    treeNode.children.push(leftNode);
    treeNode.children.push(rightNode);

    const leftHull = convexHull(pts.slice(0, mid), leftNode);
    const rightHull = convexHull(pts.slice(mid), rightNode);

    const merged = mergeHulls(leftHull, rightHull);

    steps.push({
      array: flatArray,
      highlightIndices: merged.map(p => p.id),
      swapIndices: [],
      sortedIndices: [],
      phase: "Combine",
      description: `Merged left hull (${leftHull.length} vertices) and right hull (${rightHull.length} vertices) into ${merged.length} vertices.`,
      activeNodeId: treeNode.id
    });

    return merged;
  }

  const hull = convexHull(points, rootTree);

  steps.push({
    array: flatArray,
    highlightIndices: hull.map(p => p.id),
    swapIndices: [],
    sortedIndices: hull.map(p => p.id),
    phase: "Complete",
    description: `Convex Hull complete! ${hull.length} vertices form the hull boundary.`,
    activeNodeId: rootTree.id
  });

  return { steps, treeData: rootTree };
}
