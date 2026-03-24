import { RegularList } from './components/RegularList';
import { VirtualList } from './components/VirtualList';

export default function App() {
  return (
    <div className="page">
      <header>
        <h1>Lab 09 — Task 2</h1>
        <p>Virtualization for large lists with performance comparison.</p>
      </header>

      <section className="panel">
        <h2>Virtualized List</h2>
        <VirtualList itemCount={10000} height={500} />
      </section>

      <section className="panel">
        <h2>Regular List Comparison</h2>
        <p>This list renders all items at once, which is heavier on the DOM.</p>
        <RegularList itemCount={250} />
      </section>
    </div>
  );
}
