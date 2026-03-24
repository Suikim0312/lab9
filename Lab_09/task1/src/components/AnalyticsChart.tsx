import { useMemo } from 'react';

interface AnalyticsChartProps {
  items: string[];
}

function calculateAnalytics(items: string[]): number {
  console.log('Calculating analytics...');
  console.time('analytics-calc');

  let result = 0;
  for (let i = 0; i < 1_000_000; i += 1) {
    result += Math.sqrt(i);
  }

  console.timeEnd('analytics-calc');
  return Math.round(result + items.length);
}

export function AnalyticsChart({ items }: AnalyticsChartProps) {
  const analytics = useMemo(() => calculateAnalytics(items), [items]);
  console.log('AnalyticsChart render');

  return (
    <div className="card">
      <h3>Analytics Chart</h3>
      <p><strong>Calculated value:</strong> {analytics}</p>
      <p><strong>Items:</strong> {items.join(', ')}</p>
      <small>Open DevTools console to see the memoized calculation behavior.</small>
    </div>
  );
}
