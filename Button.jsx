function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 20px",
        background: "#4CAF50",
        color: "white",
        border: "none",
        cursor: "pointer",
      }}
    >
      {text}
    </button>
  );
}

export default Button;