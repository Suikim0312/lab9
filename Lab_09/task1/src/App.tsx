import { Dashboard } from './components/Dashboard';
import { ParentComponent } from './components/Button';

export default function App() {
  return (
    <div className="page">
      <header>
        <h1>Lab 09 — Task 1</h1>
        <p>Performance optimization with React.memo, useMemo, and useCallback.</p>
      </header>

      <Dashboard />
      <ParentComponent />
    </div>
  );
}
