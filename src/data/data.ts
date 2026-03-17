import type { Column, Row } from "../types/type";

export const initialColumns: Column[] = [
  { id: "name", label: "Ism" },
  { id: "age", label: "Yosh" },
  { id: "city", label: "Shahar" },
  { id: "salary", label: "Maosh" },
];

export const rows: Row[] = [
  { name: "Ali", age: 24, city: "Toshkent", salary: 5000 },
  { name: "Barno", age: 29, city: "Samarqand", salary: 7000 },
  { name: "Jasur", age: 31, city: "Buxoro", salary: 6500 },
];
