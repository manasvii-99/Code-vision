# Code Vision

> **Watch your code come alive** — an interactive algorithm visualization and real-time racing platform built with React 19, Vite, Tailwind CSS, Zustand, GSAP, and D3.

---

## Features

- **Sorting Algorithms**: Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort, Heap Sort (with ascending/descending toggle, custom arrays, and adjustable array size/speed)
- **Searching Algorithms**: Linear Search, Binary Search, Jump Search, Interpolation Search
- **Graph Algorithms**: BFS, DFS, Dijkstra's Algorithm, Prim's Algorithm, Kruskal's Algorithm (directed/undirected & layout options)
- **Dynamic Programming**: Fibonacci, 0/1 Knapsack, Longest Increasing Subsequence (LIS), Longest Common Subsequence (LCS) with table, tree, and code views
- **Greedy Algorithms**: Activity Selection, Huffman Coding
- **Backtracking**: N-Queens, Sudoku Solver (with step-by-step playback and code view)
- **Tree Algorithms**: Tree Traversals, Binary Search Tree (BST), AVL Tree, Red-Black Tree
- **Mathematical Algorithms**: Euclidean GCD, Sieve of Eratosthenes, Prime Factorization
- **Race Mode**: Compare sorting algorithms head-to-head in real time

---

## Tech Stack

- **Frontend**: React 19, React Router v7, Tailwind CSS v4
- **State Management**: Zustand
- **Animations & Visualization**: GSAP, D3.js, Motion, tsParticles
- **Build & Tooling**: Vite 6, ESLint, Vitest

---

## Project Structure

```text
Code-vision/
├── public/               # Static assets, manifest, robots.txt, sitemap.xml
├── src/
│   ├── algorithms/       # Algorithm implementations & Vitest unit tests
│   ├── components/       # Visualizers, layout, navbar, sidebar, UI components
│   ├── lib/              # Utility helpers
│   ├── store/            # Zustand stores for algorithm & visualizer state
│   └── utils/            # Tree layout, graph helpers, animation utilities
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
git clone https://github.com/manasvii-99/Code-vision.git
cd Code-vision
npm install
```

### Development

```bash
npm run dev
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run the Vitest unit test suite |
| `npm run lint` | Run ESLint across the project |
| `npm run deploy` | Deploy `dist/` to GitHub Pages |

---

## Author

**Manasvi Bharti** — [GitHub](https://github.com/manasvii-99) · [LinkedIn](https://www.linkedin.com/in/manasvi-bharti-3a21b0255)
