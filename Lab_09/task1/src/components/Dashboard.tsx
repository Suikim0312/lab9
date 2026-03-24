import { useState } from 'react';
import { ActivityFeed } from './ActivityFeed';
import { AnalyticsChart } from './AnalyticsChart';
import { UserCard, type User } from './UserCard';

export function Dashboard() {
  const [count, setCount] = useState(0);
  const [user] = useState<User>({
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
  });
  const [items] = useState(['item1', 'item2', 'item3']);

  console.log('Dashboard render');

  return (
    <section className="panel">
      <h2>Dashboard</h2>
      <p>
        Parent count changes often. Child components use optimization techniques to reduce
        unnecessary work.
      </p>
      <button onClick={() => setCount((current) => current + 1)}>
        Increment dashboard count ({count})
      </button>

      <div className="grid">
        <UserCard user={user} />
        <AnalyticsChart items={items} />
        <ActivityFeed />
      </div>
    </section>
  );
}
