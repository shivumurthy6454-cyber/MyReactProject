
type StudentProps = {
  name: string;
  age: number;
};

function Student({ name, age }: StudentProps) {
  return (
    <div>
      <h2>Student Details</h2>
      <p>Student Name: {name}</p>
      <p>Age: {age}</p>
      <h3>Registered Successfully!</h3>
    </div>
  );
}

export default Student;
