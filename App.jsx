import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

function App() {
  const message = () => {
    alert("Button Clicked!");
  };

  return (
    <>
      <Header title="React Components Assignment" />

      <Card
        name="Vibe Code"
        course="MERN Stack Development"
      />

      <Button
        text="Click Me"
        onClick={message}
      />

      <br />
      <br />

      <Form />

      <Footer />
    </>
  );
}

export default App;