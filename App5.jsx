// Event handling
function Input() {
  return <input placeholder="Type here" onChange={(e) => console.log(e.target.value)} />;
}
function App5() {
  const handleClick = () => alert("Rachana got clicked!");
  return (
    <div className="demo">
      <span className="label">6. Events</span>
      <p>
        <button onClick={handleClick}>Click Rachana</button>
        <Input />
      </p>
    </div>
  );
}
