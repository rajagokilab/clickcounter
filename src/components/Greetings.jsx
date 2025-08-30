// Greeting.jsx
import React from "react";

const Greeting = ({ name }) => {
  const style = {
    backgroundColor: "#ffeb3b",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
    color: "#333",
    margin: "20px auto",
    width: "300px",
  };

  return <div style={style}>Hello, {name}!</div>;
};

export default Greeting;
