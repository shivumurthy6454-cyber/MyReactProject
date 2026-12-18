function StudentCard({ name, age, course, isActive }) {
  return (
    <div style={{
      border: "2px solid black",
      padding: "15px",
      margin: "10px",
      width: "200px"
    }}>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Course: {course}</p>

      <p>
        Status: {isActive ? "Active" : "Inactive"}
      </p>
    </div>
  );
}

export default StudentCard;