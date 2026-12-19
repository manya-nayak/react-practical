// Props: data passed from parent to child
function StudentCard({ name, course }) {
  return <h2>{name} - {course}</h2>;
}
function App2() {
  return (
    <div className="demo">
      <span className="label">3. Props</span>
      <StudentCard name="Manya" course="BE" />
      <StudentCard name="Shreya" course="MBBS" />
      <StudentCard name="Ravi" course="MTECH" />
    </div>
  );
}
