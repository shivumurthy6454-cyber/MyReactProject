type StudentCardProps = {
  name: string;
  course: string;
  onView: () => void;
};

function StudentCard({ name, course, onView }: StudentCardProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <button onClick={onView}>View Student</button>
    </div>
  );
}

export default StudentCard;