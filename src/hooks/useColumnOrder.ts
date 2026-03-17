import { useState, useEffect } from "react";

import type { Column } from "../types/type";
import { initialColumns } from "../data/data";

export default function useColumnOrder(): [
  Column[],
  React.Dispatch<React.SetStateAction<Column[]>>,
] {
  const [columns, setColumns] = useState<Column[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("columns-order");
    if (saved) setColumns(JSON.parse(saved));
    else setColumns(initialColumns);
  }, []);

  useEffect(() => {
    if (columns.length)
      localStorage.setItem("columns-order", JSON.stringify(columns));
  }, [columns]);

  return [columns, setColumns];
}
