import StudentCard from "./StudentCard.jsx";

function App() {
  const students = [
    { id: 1, name: "Ravi", age: 22, course: "React", isActive: true },
    { id: 2, name: "Kiran", age: 23, course: ".NET", isActive: false },
    { id: 3, name: "Arun", age: 21, course: "JavaScript", isActive: true }
  ];

  return (
    <div>
      <h1>Student Details</h1>

      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          age={student.age}
          course={student.course}
          isActive={student.isActive}
        />
      ))}
    </div>
  );
}

export default App;