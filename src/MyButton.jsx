function MyButton({ children, color }) {
  return (
    <button style={{ backgroundColor: color, color: "white" }}>
      {children}
    </button>
  );
}

export default MyButton;