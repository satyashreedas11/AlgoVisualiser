import { BarChart2, Layers, Play, Clock, Brackets, GitFork, Compass, Hexagon, ArrowUpDown, Minimize2 } from 'lucide-react';

export const algorithms = [
  {
    id: 'merge-sort',
    title: 'Merge Sort',
    description: 'A classic divide & conquer sorting algorithm that recursively halves the array, sorts the halves, and merges them back together.',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      recurrence: 'T(n) = 2T(n/2) + O(n)',
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
    },
    icon: BarChart2,
    color: 'from-blue-500 to-cyan-400',
    tags: ['Sorting', 'Array']
  },
  {
    id: 'quick-sort',
    title: 'Quick Sort',
    description: 'Selects a pivot, partitions the array around the pivot, and recursively sorts the sub-arrays. Excellent average-case performance.',
    complexity: {
      time: 'O(n log n)',
      space: 'O(log n)',
      recurrence: 'T(n) = T(k) + T(n-k-1) + O(n)',
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)',
    },
    icon: Play,
    color: 'from-emerald-500 to-teal-400',
    tags: ['Sorting', 'Array', 'In-place']
  },
  {
    id: 'matrix-multiplication',
    title: 'Matrix Multiplication (D&C)',
    description: 'Divides matrices into smaller quadrants to recursively compute their product. Uses 8 recursive multiplications.',
    complexity: {
      time: 'O(n³)',
      space: 'O(n²)',
      recurrence: 'T(n) = 8T(n/2) + O(n²)',
      best: 'O(n³)',
      average: 'O(n³)',
      worst: 'O(n³)',
    },
    icon: Layers,
    color: 'from-purple-500 to-fuchsia-400',
    tags: ['Matrix', 'Math']
  },
  {
    id: 'strassen',
    title: "Strassen's Matrix Multiplication",
    description: "Reduces 8 multiplications to 7 using clever algebraic identities, achieving sub-cubic time complexity O(n^2.807).",
    complexity: {
      time: 'O(n^2.807)',
      space: 'O(n²)',
      recurrence: 'T(n) = 7T(n/2) + O(n²)',
      best: 'O(n^2.807)',
      average: 'O(n^2.807)',
      worst: 'O(n^2.807)',
    },
    icon: Hexagon,
    color: 'from-rose-500 to-pink-400',
    tags: ['Matrix', 'Math', 'Optimized']
  },
  {
    id: 'min-max',
    title: 'Min and Max Finding',
    description: 'Divides the array into halves, recursively finds min and max in each half, then combines by comparing results.',
    complexity: {
      time: 'O(n)',
      space: 'O(log n)',
      recurrence: 'T(n) = 2T(n/2) + O(1)',
      best: 'O(n)',
      average: 'O(n)',
      worst: 'O(n)',
    },
    icon: Minimize2,
    color: 'from-amber-500 to-yellow-400',
    tags: ['Array', 'Optimization']
  },
  {
    id: 'max-subarray',
    title: 'Largest Subarray Sum',
    description: 'Finds the contiguous subarray with the largest sum by splitting the array and combining across the midpoint.',
    complexity: {
      time: 'O(n log n)',
      space: 'O(log n)',
      recurrence: 'T(n) = 2T(n/2) + O(n)',
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
    },
    icon: Brackets,
    color: 'from-orange-500 to-amber-400',
    tags: ['Array', 'Optimization']
  },
  {
    id: 'closest-pair',
    title: 'Closest Pair of Points',
    description: 'Finds the two closest points in a 2D plane by recursively splitting the point set and checking the strip around the midline.',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      recurrence: 'T(n) = 2T(n/2) + O(n)',
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
    },
    icon: Compass,
    color: 'from-sky-500 to-blue-400',
    tags: ['Geometry', '2D Points']
  },
  {
    id: 'convex-hull',
    title: 'Convex Hull',
    description: 'Constructs the convex hull of a set of 2D points by recursively splitting the point set and merging the resulting hulls.',
    complexity: {
      time: 'O(n log n)',
      space: 'O(n)',
      recurrence: 'T(n) = 2T(n/2) + O(n)',
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
    },
    icon: GitFork,
    color: 'from-indigo-500 to-violet-400',
    tags: ['Geometry', '2D Points']
  }
];
// All 8 D&C algorithms
