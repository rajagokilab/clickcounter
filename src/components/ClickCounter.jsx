// ClickCounter.jsx
import React, { Component } from "react";

class ClickCounter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0, // Initialize counter
    };
  }

  // Function to increment counter
  handleClick = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "50px",
          padding: "20px",
          border: "2px solid #0d6efd",
          borderRadius: "12px",
          width: "300px",
          marginLeft: "auto",
          marginRight: "auto",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Click Counter</h2>
        <p style={{ fontSize: "24px", marginBottom: "20px" }}>
          Count: {this.state.count}
        </p>
        <button
          onClick={this.handleClick}
          style={{
            padding: "10px 20px",
            backgroundColor: "#0d6efd",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Click Me
        </button>
      </div>
    );
  }
}

export default ClickCounter;
