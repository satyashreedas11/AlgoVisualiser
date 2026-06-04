/**
 * Maximum Subarray Sum using Divide & Conquer
 * Finds the contiguous subarray with the largest sum by
 * splitting the array and combining across the midpoint.
 */

export function generateMaxSubarraySteps(initialArray) {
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
    description: `Starting Maximum Subarray Sum (Divide & Conquer). Array: [${array.join(', ')}]`,
    activeNodeId: rootTree.id
  });

  function maxCrossingSum(low, mid, high, treeNode) {
    let leftSum = -Infinity;
    let sum = 0;
    let maxLeftIdx = mid;

    for (let i = mid; i >= low; i--) {
      sum += array[i];
      if (sum > leftSum) {
        leftSum = sum;
        maxLeftIdx = i;
      }
    }

    let rightSum = -Infinity;
    sum = 0;
    let maxRightIdx = mid + 1;

    for (let i = mid + 1; i <= high; i++) {
      sum += array[i];
      if (sum > rightSum) {
        rightSum = sum;
        maxRightIdx = i;
      }
    }

    const crossingIndices = [];
    for (let i = maxLeftIdx; i <= maxRightIdx; i++) crossingIndices.push(i);

    steps.push({
      array: [...array],
      highlightIndices: crossingIndices,
      swapIndices: [],
      sortedIndices: [],
      phase: "Combine",
      description: `Crossing sum from index ${maxLeftIdx} to ${maxRightIdx} = ${leftSum + rightSum}. Left part sum = ${leftSum}, Right part sum = ${rightSum}.`,
      activeNodeId: treeNode.id
    });

    return { sum: leftSum + rightSum, left: maxLeftIdx, right: maxRightIdx };
  }

  function maxSubarray(low, high, treeNode) {
    if (low === high) {
      steps.push({
        array: [...array],
        highlightIndices: [low],
        swapIndices: [],
        sortedIndices: [],
        phase: "Base Case",
        description: `Single element: array[${low}] = ${array[low]}.`,
        activeNodeId: treeNode.id
      });
      return { sum: array[low], left: low, right: low };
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

    const leftResult = maxSubarray(low, mid, leftNode);
    const rightResult = maxSubarray(mid + 1, high, rightNode);
    const crossResult = maxCrossingSum(low, mid, high, treeNode);

    let best;
    if (leftResult.sum >= rightResult.sum && leftResult.sum >= crossResult.sum) {
      best = leftResult;
      steps.push({
        array: [...array],
        highlightIndices: Array.from({ length: best.right - best.left + 1 }, (_, i) => best.left + i),
        swapIndices: [],
        sortedIndices: [],
        phase: "Conquer",
        description: `Left subarray has maximum sum = ${best.sum} (indices ${best.left}..${best.right}).`,
        activeNodeId: treeNode.id
      });
    } else if (rightResult.sum >= leftResult.sum && rightResult.sum >= crossResult.sum) {
      best = rightResult;
      steps.push({
        array: [...array],
        highlightIndices: Array.from({ length: best.right - best.left + 1 }, (_, i) => best.left + i),
        swapIndices: [],
        sortedIndices: [],
        phase: "Conquer",
        description: `Right subarray has maximum sum = ${best.sum} (indices ${best.left}..${best.right}).`,
        activeNodeId: treeNode.id
      });
    } else {
      best = crossResult;
      steps.push({
        array: [...array],
        highlightIndices: Array.from({ length: best.right - best.left + 1 }, (_, i) => best.left + i),
        swapIndices: [],
        sortedIndices: [],
        phase: "Conquer",
        description: `Crossing subarray has maximum sum = ${best.sum} (indices ${best.left}..${best.right}).`,
        activeNodeId: treeNode.id
      });
    }

    return best;
  }

  const result = maxSubarray(0, array.length - 1, rootTree);

  const finalHighlight = Array.from({ length: result.right - result.left + 1 }, (_, i) => result.left + i);
  steps.push({
    array: [...array],
    highlightIndices: finalHighlight,
    swapIndices: [],
    sortedIndices: finalHighlight,
    phase: "Complete",
    description: `Maximum subarray sum is ${result.sum}, from index ${result.left} to ${result.right}: [${array.slice(result.left, result.right + 1).join(', ')}].`,
    activeNodeId: rootTree.id
  });

  return { steps, treeData: rootTree };
}
