/**
 * Standard D&C Matrix Multiplication Visualizer
 * Splits matrices into quadrants and recursively multiplies them.
 * Shows the 8 recursive multiplications + 4 additions.
 */

export function generateMatrixMulSteps(size) {
  const steps = [];
  let nextNodeId = 1;
  const n = size || 4;

  // Generate random matrices
  function randomMatrix(s) {
    return Array.from({ length: s }, () =>
      Array.from({ length: s }, () => Math.floor(Math.random() * 10))
    );
  }

  const A = randomMatrix(n);
  const B = randomMatrix(n);

  function buildTree(level, label) {
    return {
      id: `node-${nextNodeId++}`,
      label,
      level,
      children: []
    };
  }

  const rootTree = buildTree(0, `${n}×${n}`);

  function matToStr(m) {
    return m.map(r => r.join(' ')).join(' | ');
  }

  steps.push({
    matrixA: A,
    matrixB: B,
    matrixC: null,
    array: A.flat(),
    highlightIndices: [],
    swapIndices: [],
    sortedIndices: [],
    phase: "Initial",
    description: `Starting D&C Matrix Multiplication of two ${n}×${n} matrices.`,
    activeNodeId: rootTree.id
  });

  function multiply(a, b, label, treeNode) {
    const sz = a.length;

    if (sz === 1) {
      const result = [[a[0][0] * b[0][0]]];
      steps.push({
        array: [a[0][0], b[0][0], result[0][0]],
        highlightIndices: [0, 1],
        swapIndices: [2],
        sortedIndices: [],
        phase: "Base Case",
        description: `Base case: ${a[0][0]} × ${b[0][0]} = ${result[0][0]}.`,
        activeNodeId: treeNode.id
      });
      return result;
    }

    const half = sz / 2;

    // Split matrices
    const a11 = a.slice(0, half).map(r => r.slice(0, half));
    const a12 = a.slice(0, half).map(r => r.slice(half));
    const a21 = a.slice(half).map(r => r.slice(0, half));
    const a22 = a.slice(half).map(r => r.slice(half));

    const b11 = b.slice(0, half).map(r => r.slice(0, half));
    const b12 = b.slice(0, half).map(r => r.slice(half));
    const b21 = b.slice(half).map(r => r.slice(0, half));
    const b22 = b.slice(half).map(r => r.slice(half));

    steps.push({
      array: a.flat(),
      highlightIndices: [],
      swapIndices: [],
      sortedIndices: [],
      phase: "Divide",
      description: `Dividing ${sz}×${sz} matrices into four ${half}×${half} quadrants each. 8 recursive multiplications required.`,
      activeNodeId: treeNode.id
    });

    const labels = ['A11·B11', 'A12·B21', 'A11·B12', 'A12·B22', 'A21·B11', 'A22·B21', 'A21·B12', 'A22·B22'];
    const childNodes = labels.map((l, i) => {
      const cn = buildTree(treeNode.level + 1, l);
      treeNode.children.push(cn);
      return cn;
    });

    const m1 = multiply(a11, b11, labels[0], childNodes[0]);
    const m2 = multiply(a12, b21, labels[1], childNodes[1]);
    const m3 = multiply(a11, b12, labels[2], childNodes[2]);
    const m4 = multiply(a12, b22, labels[3], childNodes[3]);
    const m5 = multiply(a21, b11, labels[4], childNodes[4]);
    const m6 = multiply(a22, b21, labels[5], childNodes[5]);
    const m7 = multiply(a21, b12, labels[6], childNodes[6]);
    const m8 = multiply(a22, b22, labels[7], childNodes[7]);

    // Combine
    function addMat(x, y) {
      return x.map((row, i) => row.map((val, j) => val + y[i][j]));
    }

    const c11 = addMat(m1, m2);
    const c12 = addMat(m3, m4);
    const c21 = addMat(m5, m6);
    const c22 = addMat(m7, m8);

    // Build result
    const result = [];
    for (let i = 0; i < half; i++) result.push([...c11[i], ...c12[i]]);
    for (let i = 0; i < half; i++) result.push([...c21[i], ...c22[i]]);

    steps.push({
      array: result.flat(),
      highlightIndices: [],
      swapIndices: [],
      sortedIndices: result.flat().map((_, i) => i),
      phase: "Combine",
      description: `Combined all 8 sub-products into ${sz}×${sz} result matrix. C11 = M1+M2, C12 = M3+M4, C21 = M5+M6, C22 = M7+M8.`,
      activeNodeId: treeNode.id
    });

    return result;
  }

  // Only run for power-of-2 sizes
  const C = multiply(A, B, 'C', rootTree);

  steps.push({
    array: C.flat(),
    highlightIndices: [],
    swapIndices: [],
    sortedIndices: C.flat().map((_, i) => i),
    phase: "Complete",
    description: `D&C Matrix Multiplication complete! Result matrix computed.`,
    activeNodeId: rootTree.id
  });

  return { steps, treeData: rootTree };
}
