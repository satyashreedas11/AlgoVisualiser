/**
 * Min and Max Finding using Divide & Conquer
 * Divides the array into halves, finds min/max in each half recursively,
 * then combines by comparing results.
 */

export function generateMinMaxSteps(initialArray) {
  const steps = [];
  const array = [...initialArray];
  let nextNodeId = 1;

  function buildTree(level, left, right) {
    return {
      id: `node-${nextNodeId++}`,
      label: `[${left}..${right}]`,
      level,
      children: []
    };
  }

  const rootTree = buildTree(0, 0, array.length - 1);

  steps.push({
    array: [...array],
    highlightIndices: [],
    swapIndices: [],
    sortedIndices: [],
    phase: "Initial",
    description: `Starting Min/Max finding using Divide & Conquer on array of size ${array.length}.`,
    activeNodeId: rootTree.id
  });

  function findMinMax(low, high, treeNode) {
    if (low === high) {
      steps.push({
        array: [...array],
        highlightIndices: [low],
        swapIndices: [],
        sortedIndices: [],
        phase: "Base Case",
        description: `Single element at index ${low}: value = ${array[low]}. Min = Max = ${array[low]}.`,
        activeNodeId: treeNode.id
      });
      return { min: array[low], max: array[low], minIdx: low, maxIdx: low };
    }

    if (high === low + 1) {
      const min = Math.min(array[low], array[high]);
      const max = Math.max(array[low], array[high]);
      const minIdx = array[low] <= array[high] ? low : high;
      const maxIdx = array[low] >= array[high] ? low : high;

      steps.push({
        array: [...array],
        highlightIndices: [low, high],
        swapIndices: [],
        sortedIndices: [],
        phase: "Base Case",
        description: `Two elements: array[${low}]=${array[low]}, array[${high}]=${array[high]}. Min=${min}, Max=${max}.`,
        activeNodeId: treeNode.id
      });
      return { min, max, minIdx, maxIdx };
    }

    const mid = Math.floor((low + high) / 2);

    steps.push({
      array: [...array],
      highlightIndices: [low, mid, mid + 1, high],
      swapIndices: [],
      sortedIndices: [],
      phase: "Divide",
      description: `Dividing [${low}..${high}] at mid=${mid} into [${low}..${mid}] and [${mid + 1}..${high}].`,
      activeNodeId: treeNode.id
    });

    const leftNode = buildTree(treeNode.level + 1, low, mid);
    const rightNode = buildTree(treeNode.level + 1, mid + 1, high);
    treeNode.children.push(leftNode);
    treeNode.children.push(rightNode);

    const leftResult = findMinMax(low, mid, leftNode);
    const rightResult = findMinMax(mid + 1, high, rightNode);

    const finalMin = leftResult.min <= rightResult.min ? leftResult.min : rightResult.min;
    const finalMax = leftResult.max >= rightResult.max ? leftResult.max : rightResult.max;
    const finalMinIdx = leftResult.min <= rightResult.min ? leftResult.minIdx : rightResult.minIdx;
    const finalMaxIdx = leftResult.max >= rightResult.max ? leftResult.maxIdx : rightResult.maxIdx;

    steps.push({
      array: [...array],
      highlightIndices: [finalMinIdx, finalMaxIdx],
      swapIndices: [],
      sortedIndices: [],
      phase: "Combine",
      description: `Combining: Left(min=${leftResult.min}, max=${leftResult.max}) vs Right(min=${rightResult.min}, max=${rightResult.max}). Result: Min=${finalMin}, Max=${finalMax}.`,
      activeNodeId: treeNode.id
    });

    return { min: finalMin, max: finalMax, minIdx: finalMinIdx, maxIdx: finalMaxIdx };
  }

  const result = findMinMax(0, array.length - 1, rootTree);

  steps.push({
    array: [...array],
    highlightIndices: [],
    swapIndices: [result.minIdx, result.maxIdx],
    sortedIndices: [result.minIdx, result.maxIdx],
    phase: "Complete",
    description: `Min/Max found! Minimum = ${result.min} (index ${result.minIdx}), Maximum = ${result.max} (index ${result.maxIdx}).`,
    activeNodeId: rootTree.id
  });

  return { steps, treeData: rootTree };
}
