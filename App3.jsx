// State with useState
function App3() {
  const [count, setCount] = React.useState(0);
  return (
    <div className="demo">
      <span className="label">4. State (useState)</span>
      <h1>Count is {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
