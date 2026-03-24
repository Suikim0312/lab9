import { memo, useCallback, useState } from 'react';

interface ButtonProps {
  onClick: () => void;
  label: string;
}

export const Button = memo(function Button({ onClick, label }: ButtonProps) {
  console.log(`Button "${label}" render`);
  return <button onClick={onClick}>{label}</button>;
});

export function ParentComponent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log('button clicked');
  }, []);

  const handleIncrement = useCallback(() => {
    setCount((current) => current + 1);
  }, []);

  return (
    <section className="panel">
      <h2>useCallback Demo</h2>
      <p>Count: {count}</p>
      <div className="button-row">
        <Button onClick={handleClick} label="Click me" />
        <Button onClick={handleIncrement} label="Increment" />
      </div>
    </section>
  );
}
