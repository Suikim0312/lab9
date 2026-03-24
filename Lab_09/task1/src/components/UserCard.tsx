import { memo } from 'react';

export interface User {
  id: number;
  name: string;
  email: string;
}

interface UserCardProps {
  user: User;
}

export const UserCard = memo(function UserCard({ user }: UserCardProps) {
  console.log('UserCard render');

  return (
    <div className="card">
      <h3>User Card</h3>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <small>This component is wrapped with React.memo.</small>
    </div>
  );
});

export const UserCardWithCompare = memo(
  function UserCardWithCompare({ user }: UserCardProps) {
    return (
      <div className="card">
        <h3>User Card With Custom Compare</h3>
        <p>{user.name}</p>
        <p>{user.email}</p>
      </div>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.user.id === nextProps.user.id &&
      prevProps.user.name === nextProps.user.name &&
      prevProps.user.email === nextProps.user.email
    );
  },
);
