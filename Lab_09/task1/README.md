# Lab 09 — Task 1

Student Name: ____________________  
Student ID: ____________________  
Date: ____________________

## Topic
Memoization with `React.memo`, `useMemo`, and `useCallback`.

## Files
- `src/components/Dashboard.tsx`
- `src/components/UserCard.tsx`
- `src/components/AnalyticsChart.tsx`
- `src/components/Button.tsx`
- `src/components/ActivityFeed.tsx`

## How to run
```bash
npm install
npm run dev
```

## What this demo shows
- `React.memo` prevents `UserCard` from re-rendering when its props do not change.
- `useMemo` caches an expensive analytics calculation.
- `useCallback` keeps callback references stable when passed into memoized buttons.
- `console.log()` and `console.time()` in DevTools show the render behavior.

## Profiling notes
1. Open browser DevTools.
2. Watch the Console while clicking buttons.
3. Use React DevTools Profiler to compare renders before and after optimization.
