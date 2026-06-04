/**
 * @typedef {Object} MergeSortStep
 * @property {number[]} array - The current state of the array
 * @property {number[]} highlightIndices - Indices being compared
 * @property {number[]} swapIndices - Indices being swapped or overwritten
 * @property {number[]} sortedIndices - Indices that are in their final sorted position
 * @property {string} phase - "Divide", "Conquer", or "Combine"
 * @property {string} description - Explanation of what's happening
 * @property {string} activeNodeId - ID of the active node in the recursion tree
 */

/**
 * Generates steps for Merge Sort visualization
 * @param {number[]} initialArray 
 * @returns {{ steps: MergeSortStep[], treeData: any }}
 */
export function generateMergeSortSteps(initialArray) {
  const steps = [];
  const array = [...initialArray];
  let nextNodeId = 1;

  // Build a tree of recursion
  function buildTree(level, left, right) {
    const id = `node-${nextNodeId++}`;
    const node = {
      id,
      label: `[${left}..${right}]`, // Changed index format
      level,
      children: []
    };
    return node;
  }

  const rootTree = buildTree(0, 0, array.length - 1);

  // Initial Step
  steps.push({
    array: [...array],
    highlightIndices: [],
    swapIndices: [],
    sortedIndices: [],
    phase: "Initial",
    description: "Starting Merge Sort. The algorithm recursively divides the array in half until each sub-array has only one element.",
    activeNodeId: rootTree.id
  });

  function merge(left, mid, right, treeNode) {
    const n1 = mid - left + 1;
    const n2 = right - mid;

    // Create temp arrays
    const L = new Array(n1);
    const R = new Array(n2);

    for (let i = 0; i < n1; i++) L[i] = array[left + i];
    for (let j = 0; j < n2; j++) R[j] = array[mid + 1 + j];

    let i = 0, j = 0, k = left;

    steps.push({
      array: [...array],
      highlightIndices: [left, right],
      swapIndices: [],
      sortedIndices: [],
      phase: "Combine",
      description: `Merging sub-arrays [${left}..${mid}] and [${mid + 1}..${right}].`,
      activeNodeId: treeNode.id,
    });

    while (i < n1 && j < n2) {
      // Comparison step
      steps.push({
        array: [...array],
        highlightIndices: [left + i, mid + 1 + j],
        swapIndices: [],
        sortedIndices: [],
        phase: "Combine",
        description: `Comparing L[${i}] (${L[i]}) and R[${j}] (${R[j]}).`,
        activeNodeId: treeNode.id,
      });

      if (L[i] <= R[j]) {
        array[k] = L[i];
        i++;
      } else {
        array[k] = R[j];
        j++;
      }

      // Write step
      steps.push({
        array: [...array],
        highlightIndices: [],
        swapIndices: [k],
        sortedIndices: [],
        phase: "Combine",
        description: `Writing ${array[k]} into the merged array at index ${k}.`,
        activeNodeId: treeNode.id,
      });
      k++;
    }

    // Copy remaining elements
    while (i < n1) {
      array[k] = L[i];
      steps.push({
        array: [...array],
        highlightIndices: [],
        swapIndices: [k],
        sortedIndices: [],
        phase: "Combine",
        description: `Copying remaining element ${L[i]} from left sub-array.`,
        activeNodeId: treeNode.id,
      });
      i++;
      k++;
    }

    while (j < n2) {
      array[k] = R[j];
      steps.push({
        array: [...array],
        highlightIndices: [],
        swapIndices: [k],
        sortedIndices: [],
        phase: "Combine",
        description: `Copying remaining element ${R[j]} from right sub-array.`,
        activeNodeId: treeNode.id,
      });
      j++;
      k++;
    }

    // Finished merging this branch
    steps.push({
      array: [...array],
      highlightIndices: [],
      swapIndices: [],
      sortedIndices: [], // We'll manage globally at the end
      phase: "Combine",
      description: `Merged result: [${array.slice(left, right + 1).join(', ')}]`,
      activeNodeId: treeNode.id,
    });
  }

  function mergeSort(left, right, treeNode) {
    if (left >= right) {
      // Base case
      steps.push({
        array: [...array],
        highlightIndices: [left],
        swapIndices: [],
        sortedIndices: [],
        phase: "Base Case",
        description: `Sub-array has 1 element: [${array[left]}]. It is already sorted.`,
        activeNodeId: treeNode.id,
      });
      treeNode.value = array[left];
      return;
    }

    let mid = Math.floor(left + (right - left) / 2);

    // Divison Step
    steps.push({
      array: [...array],
      highlightIndices: [left, mid, mid + 1, right],
      swapIndices: [],
      sortedIndices: [],
      phase: "Divide",
      description: `Dividing array from index ${left} to ${right} into two halves: [${left}..${mid}] and [${mid + 1}..${right}].`,
      activeNodeId: treeNode.id,
    });

    const leftNode = buildTree(treeNode.level + 1, left, mid);
    const rightNode = buildTree(treeNode.level + 1, mid + 1, right);
    
    treeNode.children.push(leftNode);
    treeNode.children.push(rightNode);

    // Sort left half
    steps.push({
      array: [...array],
      highlightIndices: [],
      swapIndices: [],
      sortedIndices: [],
      phase: "Divide",
      description: `Recursively solving left half: [${left}..${mid}]`,
      activeNodeId: leftNode.id,
    });
    mergeSort(left, mid, leftNode);

    // Sort right half
    steps.push({
      array: [...array],
      highlightIndices: [],
      swapIndices: [],
      sortedIndices: [],
      phase: "Divide",
      description: `Recursively solving right half: [${mid + 1}..${right}]`,
      activeNodeId: rightNode.id,
    });
    mergeSort(mid + 1, right, rightNode);

    // Merge halves
    merge(left, mid, right, treeNode);
  }

  mergeSort(0, array.length - 1, rootTree);

  // Final step
  steps.push({
    array: [...array],
    highlightIndices: [],
    swapIndices: [],
    sortedIndices: array.map((_, i) => i), // All sorted
    phase: "Complete",
    description: "Merge Sort is complete! The array is fully sorted.",
    activeNodeId: rootTree.id
  });

  return { steps, treeData: rootTree };
}
