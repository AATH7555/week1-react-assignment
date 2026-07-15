function Header(props) {
  return (
    <header
      style={{
        background: "#1976d2",
        color: "white",
        padding: "15px",
        textAlign: "center",
      }}
    >
      <h1>{props.title}</h1>
    </header>
  );
}

export default Header;