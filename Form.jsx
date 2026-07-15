import { useState } from "react";

function Form() {
  const [name, setName] = useState("");

  const submitForm = (e) => {
    e.preventDefault();
    alert("Welcome " + name);
  };

  return (
    <form onSubmit={submitForm}>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Form;