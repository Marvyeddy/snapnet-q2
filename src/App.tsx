import React, { useState } from "react";

type Cell = {
  row: number;
  col: number;
};

const App: React.FC = () => {
  const [rows, setRows] = useState(5);
  const [cols, setCols] = useState(5);
  const [start, setStart] = useState<Cell | null>(null);
  const [end, setEnd] = useState<Cell | null>(null);
  const [path, setPath] = useState<Cell[]>([]);

  const grid = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({ row: r, col: c }))
  );

  const handleCellClick = (cell: Cell) => {
    if (!start) setStart(cell);
    else if (!end) setEnd(cell);
  };

  const resetGrid = () => {
    setStart(null);
    setEnd(null);
    setPath([]);
  };

  const findPath = () => {
    if (!start || !end) return alert("Please select start and end points!");
    const result = bfs(grid, start, end);
    setPath(result);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50 py-10 px-4">
      <h1 className="text-2xl font-bold text-purple-600 mb-6">
        Shortest Path Visualizer (BFS)
      </h1>

      {/* Controls */}
      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex gap-2 items-center">
          <label className="text-sm font-medium text-gray-700">Rows:</label>
          <input
            type="number"
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
            className="w-20 border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>
        <div className="flex gap-2 items-center">
          <label className="text-sm font-medium text-gray-700">Columns:</label>
          <input
            type="number"
            value={cols}
            onChange={(e) => setCols(Number(e.target.value))}
            className="w-20 border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>
        <button
          onClick={resetGrid}
          className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-lg text-sm font-medium"
        >
          Reset
        </button>
        <button
          onClick={findPath}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-1 rounded-lg text-sm font-medium"
        >
          Find Path
        </button>
      </div>

      {/* Grid */}
      <div
        className="grid gap-1"
        style={{
          gridTemplateColumns: `repeat(${cols}, 40px)`,
        }}
      >
        {grid.flat().map((cell) => {
          const isStart = start?.row === cell.row && start?.col === cell.col;
          const isEnd = end?.row === cell.row && end?.col === cell.col;
          const isPath = path.some(
            (p) => p.row === cell.row && p.col === cell.col
          );

          return (
            <div
              key={`${cell.row}-${cell.col}`}
              onClick={() => handleCellClick(cell)}
              className={`w-10 h-10 border rounded-md cursor-pointer transition-colors
                ${isStart ? "bg-green-500" : ""}
                ${isEnd ? "bg-red-500" : ""}
                ${isPath ? "bg-yellow-400" : ""}
                ${
                  !isStart && !isEnd && !isPath
                    ? "bg-white hover:bg-gray-100"
                    : ""
                }
              `}
            />
          );
        })}
      </div>

      <p className="text-gray-600 mt-6 text-sm">
        Click to select{" "}
        <span className="text-green-600 font-semibold">Start</span> and{" "}
        <span className="text-red-600 font-semibold">End</span> points.
      </p>
    </div>
  );
};

export default App;

/** BFS shortest path algorithm */
function bfs(grid: Cell[][], start: Cell, end: Cell): Cell[] {
  const rows = grid.length;
  const cols = grid[0].length;
  const queue: Cell[] = [start];
  const visited = new Set<string>();
  const parent: Record<string, Cell | null> = {};

  const key = (r: number, c: number) => `${r},${c}`;
  visited.add(key(start.row, start.col));
  parent[key(start.row, start.col)] = null;

  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (queue.length > 0) {
    const cell = queue.shift()!;
    if (cell.row === end.row && cell.col === end.col) break;

    for (const [dr, dc] of directions) {
      const nr = cell.row + dr;
      const nc = cell.col + dc;

      if (nr >= 0 && nc >= 0 && nr < rows && nc < cols) {
        const keyStr = key(nr, nc);
        if (!visited.has(keyStr)) {
          visited.add(keyStr);
          parent[keyStr] = cell;
          queue.push({ row: nr, col: nc });
        }
      }
    }
  }

  const path: Cell[] = [];
  let current: Cell | null = end;

  while (current) {
    path.unshift(current);
    current = parent[key(current.row, current.col)] ?? null;
  }

  if (path[0].row !== start.row || path[0].col !== start.col) {
    alert("No path found!");
    return [];
  }

  return path;
}
