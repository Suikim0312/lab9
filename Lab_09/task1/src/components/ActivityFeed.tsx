export function ActivityFeed() {
  console.log('ActivityFeed render');

  const activities = [
    'Signed in',
    'Updated profile',
    'Viewed analytics',
    'Downloaded report',
  ];

  return (
    <div className="card">
      <h3>Activity Feed</h3>
      <ul>
        {activities.map((activity) => (
          <li key={activity}>{activity}</li>
        ))}
      </ul>
    </div>
  );
}
