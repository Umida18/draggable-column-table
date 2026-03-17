import type { Column } from "../types/type";

interface TableHeaderProps {
  columns: Column[];
  draggedCol: Column | null;
  setDraggedCol: (col: Column | null) => void;
  setColumns: (cols: Column[]) => void;
}

export default function TableHeader({
  columns,
  draggedCol,
  setDraggedCol,
  setColumns,
}: TableHeaderProps) {
  const handleDragStart = (col: Column) => {
    setDraggedCol(col);
  };

  const handleDrop = (targetCol: Column) => {
    if (!draggedCol || draggedCol.id === targetCol.id) return;

    const newCols = [...columns];
    const fromIndex = newCols.findIndex((c) => c.id === draggedCol.id);
    const toIndex = newCols.findIndex((c) => c.id === targetCol.id);
    const [moved] = newCols.splice(fromIndex, 1);
    newCols.splice(toIndex, 0, moved);

    setColumns(newCols);
  };

  return (
    <tr>
      {columns.map((col) => (
        <th
          key={col.id}
          draggable
          onDragStart={() => handleDragStart(col)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDrop(col)}
          className="border px-4 py-2 cursor-move bg-gray-100"
        >
          {col.label}
        </th>
      ))}
    </tr>
  );
}
