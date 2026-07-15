function Card({ name, course }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        borderRadius: "8px",
        padding: "15px",
        margin: "15px",
        width: "250px",
      }}
    >
      <h2>{name}</h2>
      <p>Course: {course}</p>
    </div>
  );
}

export default Card;