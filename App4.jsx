// Side effects with useEffect: a live clock
function App4() {
  const [time, setTime] = React.useState(new Date());
  React.useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="demo">
      <span className="label">5. Effect (useEffect)</span>
      <h1>{time.toLocaleTimeString()}</h1>
    </div>
  );
}
