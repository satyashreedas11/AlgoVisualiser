/**
 * @typedef {Object} QuickSortStep
 * @property {number[]} array - The current state of the array
 * @property {number[]} highlightIndices - Indices being compared
 * @property {number[]} swapIndices - Indices being swapped or overwritten
 * @property {number[]} sortedIndices - Indices that are in their final sorted position
 * @property {number} pivotIndex - The current pivot
 * @property {string} phase - "Divide", "Conquer", or "Combine"
 * @property {string} description - Explanation of what's happening
 * @property {string} activeNodeId - ID of the active node in the recursion tree
 */

export function generateQuickSortSteps(initialArray) {
  const steps = [];
  const array = [...initialArray];
  let nextNodeId = 1;

  const sortedSet = new Set();
  
  function getSortedArray() {
    return Array.from(sortedSet);
  }

  function buildTree(level, left, right) {
    const id = `node-${nextNodeId++}`;
    return {
      id,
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
    sortedIndices: getSortedArray(),
    pivotIndex: -1,
    phase: "Initial",
    description: "Starting Quick Sort. A pivot is chosen, and the array is partitioned around it.",
    activeNodeId: rootTree.id
  });

  function partition(low, high, treeNode) {
    // We choose the last element as pivot
    const pivot = array[high];
    let i = low - 1; // Index of smaller element

    steps.push({
      array: [...array],
      highlightIndices: [],
      swapIndices: [],
      sortedIndices: getSortedArray(),
      pivotIndex: high,
      phase: "Divide",
      description: `Choosing pivot element ${pivot} at index ${high}. Partitioning array [${low}..${high}].`,
      activeNodeId: treeNode.id
    });

    for (let j = low; j < high; j++) {
      steps.push({
        array: [...array],
        highlightIndices: [j, high],
        swapIndices: [],
        sortedIndices: getSortedArray(),
        pivotIndex: high,
        phase: "Conquer",
        description: `Comparing array[${j}] (${array[j]}) with pivot (${pivot}).`,
        activeNodeId: treeNode.id
      });

      if (array[j] < pivot) {
        i++;
        // Swap array[i] and array[j]
        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;

        if (i !== j) {
           steps.push({
             array: [...array],
             highlightIndices: [],
             swapIndices: [i, j],
             sortedIndices: getSortedArray(),
             pivotIndex: high,
             phase: "Conquer",
             description: `${array[i]} < ${pivot}. Swapping elements at index ${i} and ${j}.`,
             activeNodeId: treeNode.id
           });
        }
      }
    }

    // Swap array[i+1] and array[high] (put pivot in correct place)
    let temp = array[i + 1];
    array[i + 1] = array[high];
    array[high] = temp;

    sortedSet.add(i + 1);

    steps.push({
      array: [...array],
      highlightIndices: [],
      swapIndices: [i + 1, high],
      sortedIndices: getSortedArray(),
      pivotIndex: i + 1,
      phase: "Combine",
      description: `Swapping pivot with element at index ${i + 1}. Pivot ${pivot} is now in its FINAL sorted position.`,
      activeNodeId: treeNode.id
    });

    return i + 1;
  }

  function quickSort(low, high, treeNode) {
    if (low < high) {
      // pi is partitioning index, array[pi] is now at right place
      let pi = partition(low, high, treeNode);
      
      treeNode.value = array[pi];

      const leftNode = buildTree(treeNode.level + 1, low, pi - 1);
      const rightNode = buildTree(treeNode.level + 1, pi + 1, high);
      
      if (low < pi) treeNode.children.push(leftNode);
      if (pi < high) treeNode.children.push(rightNode);

      // Separately sort elements before and after partition
      if (low < pi) {
        steps.push({
          array: [...array],
          highlightIndices: [],
          swapIndices: [],
          sortedIndices: getSortedArray(),
          pivotIndex: -1,
          phase: "Divide",
          description: `Recursively sorting left sub-array: [${low}..${pi - 1}]`,
          activeNodeId: leftNode.id
        });
        quickSort(low, pi - 1, leftNode);
      } else {
        // Base case: 1 element is automatically sorted
        sortedSet.add(low);
      }

      if (pi < high) {
        steps.push({
          array: [...array],
          highlightIndices: [],
          swapIndices: [],
          sortedIndices: getSortedArray(),
          pivotIndex: -1,
          phase: "Divide",
          description: `Recursively sorting right sub-array: [${pi + 1}..${high}]`,
          activeNodeId: rightNode.id
        });
        quickSort(pi + 1, high, rightNode);
      } else {
        sortedSet.add(high);
      }
      
    } else if (low === high) {
      sortedSet.add(low);
      treeNode.value = array[low];
      steps.push({
        array: [...array],
        highlightIndices: [],
        swapIndices: [],
        sortedIndices: getSortedArray(),
        pivotIndex: -1,
        phase: "Base Case",
        description: `Arrays of size 1 are already sorted (index ${low}).`,
        activeNodeId: treeNode.id
      });
    }
  }

  quickSort(0, array.length - 1, rootTree);

  // Mark any remaining as sorted (all of them)
  for (let i = 0; i < array.length; i++) sortedSet.add(i);

  steps.push({
    array: [...array],
    highlightIndices: [],
    swapIndices: [],
    sortedIndices: getSortedArray(),
    pivotIndex: -1,
    phase: "Complete",
    description: "Quick Sort is complete! The array is fully sorted.",
    activeNodeId: rootTree.id
  });

  return { steps, treeData: rootTree };
}
