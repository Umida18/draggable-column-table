import { useState } from "react";

import { rows } from "./data/data";
import type { Column } from "./types/type";
import useColumnOrder from "./hooks/useColumnOrder";

import TableHeader from "./components/TableHeader";
import TableBody from "./components/TableBody";

export default function App() {
  const [columns, setColumns] = useColumnOrder();
  const [draggedCol, setDraggedCol] = useState<Column | null>(null);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Draggable Column Table</h1>
      <table className="border border-gray-300">
        <thead>
          <TableHeader
            columns={columns}
            draggedCol={draggedCol}
            setDraggedCol={setDraggedCol}
            setColumns={setColumns}
          />
        </thead>
        <tbody>
          <TableBody rows={rows} columns={columns} />
        </tbody>
      </table>
    </div>
  );
}
