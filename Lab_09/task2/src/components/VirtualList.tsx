import { useCallback, useMemo, useState } from 'react';
import { FixedSizeList as List, type ListChildComponentProps } from 'react-window';
import { generateItems, type Item } from '../utils/generateItems';

interface VirtualListProps {
  itemCount?: number;
  height?: number;
}

interface RowData {
  items: Item[];
}

function Row({ index, style, data }: ListChildComponentProps<RowData>) {
  const item = data.items[index];

  return (
    <div style={style} className="list-item">
      <h4>{item.title}</h4>
      <p>{item.description}</p>
      <span className="category">{item.category}</span>
    </div>
  );
}

export function VirtualList({ itemCount = 10000, height = 500 }: VirtualListProps) {
  const [filter, setFilter] = useState('');

  const items = useMemo(() => generateItems(itemCount), [itemCount]);

  const filteredItems = useMemo(() => {
    if (!filter) return items;

    const query = filter.toLowerCase();
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query),
    );
  }, [items, filter]);

  const handleFilterChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setFilter(event.target.value);
    },
    [],
  );

  return (
    <div className="virtual-list-container">
      <input
        type="text"
        placeholder="Filter items..."
        value={filter}
        onChange={handleFilterChange}
        className="filter-input"
      />

      <div className="list-info">
        Showing {filteredItems.length} of {items.length} items
      </div>

      <List
        height={height}
        itemCount={filteredItems.length}
        itemSize={92}
        width="100%"
        itemData={{ items: filteredItems }}
      >
        {Row}
      </List>
    </div>
  );
}
