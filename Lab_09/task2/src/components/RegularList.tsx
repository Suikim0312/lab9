import { useMemo } from 'react';
import { generateItems } from '../utils/generateItems';

export function RegularList({ itemCount = 10000 }: { itemCount?: number }) {
  const items = useMemo(() => generateItems(itemCount), [itemCount]);

  return (
    <div className="regular-list">
      {items.map((item) => (
        <div key={item.id} className="list-item static-item">
          <h4>{item.title}</h4>
          <p>{item.description}</p>
          <span className="category">{item.category}</span>
        </div>
      ))}
    </div>
  );
}
