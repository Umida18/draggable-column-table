import type { Column, Row } from "../types/type";

interface TableBodyProps {
  rows: Row[];
  columns: Column[];
}

export default function TableBody({ rows, columns }: TableBodyProps) {
  return (
    <>
      {rows.map((row, i) => (
        <tr key={i}>
          {columns.map((col) => (
            <td key={col.id} className="border px-4 py-2">
              {row[col.id as keyof Row]}
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
