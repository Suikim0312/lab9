export interface Item {
  id: number;
  title: string;
  description: string;
  timestamp: Date;
  category: string;
}

export function generateItems(count: number): Item[] {
  const categories = ['Tech', 'Science', 'Business', 'Sports', 'Entertainment'];
  const items: Item[] = [];

  for (let index = 0; index < count; index += 1) {
    items.push({
      id: index,
      title: `Item ${index + 1}`,
      description: `This is the description for item ${index + 1}. It contains some text.`,
      timestamp: new Date(Date.now() - Math.random() * 10_000_000_000),
      category: categories[Math.floor(Math.random() * categories.length)],
    });
  }

  return items;
}
