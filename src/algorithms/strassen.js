/**
 * Strassen's Matrix Multiplication
 * Uses 7 recursive multiplications instead of 8,
 * achieving O(n^2.807) complexity instead of O(n^3).
 */

export function generateStrassenSteps(size) {
  const steps = [];
  let nextNodeId = 1;
  const n = size || 4;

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

  const rootTree = buildTree(0, `S(${n})`);

  function addMat(x, y) {
    return x.map((row, i) => row.map((val, j) => val + y[i][j]));
  }

  function subMat(x, y) {
    return x.map((row, i) => row.map((val, j) => val - y[i][j]));
  }

  steps.push({
    array: A.flat(),
    highlightIndices: [],
    swapIndices: [],
    sortedIndices: [],
    phase: "Initial",
    description: `Starting Strassen's Algorithm on two ${n}×${n} matrices. Only 7 recursive multiplications needed (vs 8 in standard D&C).`,
    activeNodeId: rootTree.id
  });

  function strassen(a, b, treeNode) {
    const sz = a.length;

    if (sz === 1) {
      const result = [[a[0][0] * b[0][0]]];
      steps.push({
        array: [a[0][0], b[0][0], result[0][0]],
        highlightIndices: [0, 1],
        swapIndices: [2],
        sortedIndices: [],
        phase: "Base Case",
        description: `Base: ${a[0][0]} × ${b[0][0]} = ${result[0][0]}`,
        activeNodeId: treeNode.id
      });
      return result;
    }

    const half = sz / 2;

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
      description: `Splitting ${sz}×${sz} into quadrants. Computing 7 Strassen products: M1..M7.`,
      activeNodeId: treeNode.id
    });

    const labels = ['M1=(A11+A22)(B11+B22)', 'M2=(A21+A22)B11', 'M3=A11(B12-B22)', 'M4=A22(B21-B11)', 'M5=(A11+A12)B22', 'M6=(A21-A11)(B11+B12)', 'M7=(A12-A22)(B21+B22)'];
    const childNodes = labels.map(l => {
      const cn = buildTree(treeNode.level + 1, l.slice(0, 8));
      treeNode.children.push(cn);
      return cn;
    });

    const m1 = strassen(addMat(a11, a22), addMat(b11, b22), childNodes[0]);
    const m2 = strassen(addMat(a21, a22), b11, childNodes[1]);
    const m3 = strassen(a11, subMat(b12, b22), childNodes[2]);
    const m4 = strassen(a22, subMat(b21, b11), childNodes[3]);
    const m5 = strassen(addMat(a11, a12), b22, childNodes[4]);
    const m6 = strassen(subMat(a21, a11), addMat(b11, b12), childNodes[5]);
    const m7 = strassen(subMat(a12, a22), addMat(b21, b22), childNodes[6]);

    // C11 = M1 + M4 - M5 + M7
    const c11 = addMat(subMat(addMat(m1, m4), m5), m7);
    // C12 = M3 + M5
    const c12 = addMat(m3, m5);
    // C21 = M2 + M4
    const c21 = addMat(m2, m4);
    // C22 = M1 - M2 + M3 + M6
    const c22 = addMat(addMat(subMat(m1, m2), m3), m6);

    const result = [];
    for (let i = 0; i < half; i++) result.push([...c11[i], ...c12[i]]);
    for (let i = 0; i < half; i++) result.push([...c21[i], ...c22[i]]);

    steps.push({
      array: result.flat(),
      highlightIndices: [],
      swapIndices: [],
      sortedIndices: result.flat().map((_, i) => i),
      phase: "Combine",
      description: `Combined 7 products into ${sz}×${sz} result. C11=M1+M4-M5+M7, C12=M3+M5, C21=M2+M4, C22=M1-M2+M3+M6.`,
      activeNodeId: treeNode.id
    });

    return result;
  }

  const C = strassen(A, B, rootTree);

  steps.push({
    array: C.flat(),
    highlightIndices: [],
    swapIndices: [],
    sortedIndices: C.flat().map((_, i) => i),
    phase: "Complete",
    description: `Strassen's multiplication complete! Used only 7 multiplications per level vs 8 in standard D&C, achieving O(n^2.807).`,
    activeNodeId: rootTree.id
  });

  return { steps, treeData: rootTree };
}
