# Draggable Column Table

React + TypeScript + Vite’da yozilgan jadval. Faqat ustunlarni drag & drop uchun va qatorlar avtomatik tartiblanadi.

## Qanday ishlaydi

- Faqat **ustunlar** drag & drop qilinadi
- Qatorlar (`tbody`) **avtomatik yangi tartibga moslanadi**
- Ustunlar o‘zgartirilgan tartibda **localStorage**’da saqlanadi

## Fayl strukturasining

- **components/** → UI qismlari:
  - `TableHeader` → ustun sarlavhalari va drag & drop logikasi
  - `TableBody` → qatorlarni chiqarish va ustun tartibiga moslash
- **hooks/** → custom hook: `useColumnOrder` (ustun tartibini saqlash)
- **types/** → TypeScript interface va type’lar
- **data/** → sample jadval ma’lumotlari
- **App.tsx** → asosiy component, table shu yerda render qilinadi
- **index.css** → pure CSS styling
