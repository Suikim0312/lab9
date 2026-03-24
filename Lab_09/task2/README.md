# Lab 09 — Task 2

Student Name: ____________________  
Student ID: ____________________  
Date: ____________________

## Topic
Virtualization for large lists using `react-window`.

## Files
- `src/utils/generateItems.ts`
- `src/components/VirtualList.tsx`
- `src/components/RegularList.tsx`

## How to run
```bash
npm install
npm run dev
```

## What this demo shows
- Generates 10,000 mock items.
- Uses `FixedSizeList` from `react-window` to only render visible rows.
- Includes a text filter for title/category.
- Compares a virtualized list with a regular mapped list.

## Performance comparison notes
Use browser DevTools to compare:
1. Render time.
2. DOM node count.
3. Scroll smoothness.

Expected result: the virtualized list should create far fewer DOM nodes and scroll more smoothly.
