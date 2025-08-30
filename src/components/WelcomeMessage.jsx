// WelcomeMessage.jsx
import React from "react";

const WelcomeMessage = () => {
  const style = {
    backgroundColor: "#d1e7dd",
    color: "#0f5132",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
    margin: "20px auto",
    width: "400px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  };

  return <div style={style}>Welcome to React Learning!</div>;
};

export default WelcomeMessage;
