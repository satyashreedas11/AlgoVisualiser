# Divide & Conquer Algorithm Visualizer

A modern, interactive educational platform designed to help students and developers deeply understand Divide & Conquer algorithms. This application provides step-by-step visualizations, synchronized recursion trees, and comprehensive complexity analysis for eight fundamental algorithms.

## Features

- **Interactive Animations**: Step-by-step playback controls (Play, Pause, Next, Previous) with adjustable speed.
- **Synchronized Recursion Trees**: Real-time rendering of the call stack and recursion tree, highlighting the active execution context at every step.
- **Complexity Analysis**: Detailed breakdown of each algorithm's recurrence relations and Best/Average/Worst-case time and space complexities based on the Master Theorem.
- **Glassmorphism UI**: A premium, modern interface with responsive layouts that work seamlessly across desktop and mobile devices.

## Implemented Algorithms

The visualizer currently supports the following algorithms:

1. **Merge Sort**: A classic sorting algorithm that recursively halves the array and merges the sorted halves.
2. **Quick Sort**: Selects a pivot, partitions the array, and recursively sorts the sub-arrays.
3. **Maximum Subarray Sum**: Finds the contiguous subarray with the largest sum by splitting the array and computing crossing sums.
4. **Min and Max Finding**: Efficiently finds the minimum and maximum elements in an array by recursively dividing and comparing.
5. **Standard Matrix Multiplication**: Computes the product of two matrices using 8 recursive multiplications.
6. **Strassen's Matrix Multiplication**: An optimized approach that reduces the number of recursive multiplications from 8 to 7, achieving sub-cubic time complexity.
7. **Closest Pair of Points**: Finds the two closest points in a 2D plane by recursively splitting the point set and checking the dividing strip.
8. **Convex Hull**: Constructs the convex hull of a set of 2D points by recursively splitting the point set and merging the resulting hulls.

## Technology Stack

- **Framework**: React.js with Vite
- **Routing**: React Router
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Data Visualization (Recursion Trees)**: D3.js
- **Icons**: Lucide React

## Architecture and Approach

The application is built with a clear separation of concerns to ensure scalability and ease of adding new algorithms:

### 1. Algorithm State Generators (`src/algorithms/`)
Unlike standard recursive implementations that execute instantly, the algorithms in this project are implemented as "step generators". They execute synchronously but push discrete "state snapshots" into an array at critical points (Divide, Conquer, Combine, Base Case). 
Each step snapshot contains:
- The current state of the array, matrix, or point set.
- Indices to highlight or swap.
- A human-readable description of what is happening in the current step.
- The ID of the currently active node in the recursion tree.

### 2. Visualization Engine (`src/components/visualizer/`)
The Visualization View consumes the generated array of state snapshots. It manages an internal `stepIndex` state, which is scrubbed backwards or forwards through the playback controls.
- **ArrayVisualizer**: Renders bar charts for array-based algorithms.
- **RecursionTree**: Uses D3.js to dynamically draw and zoom into the hierarchical call tree, applying glow effects to the currently active tree node based on the current step's `activeNodeId`.

### 3. Routing and Layout
The application utilizes React Router to separate the Algorithm Library (Home) from the active Visualizer Workspace. The algorithms' configurations (title, description, complexity metadata) are centralized in `src/data/algorithms.js`.

## Getting Started

### Prerequisites

Ensure you have Node.js (version 16 or later) installed on your system.

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd algovisualiser
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.
