// App.jsx
import React from "react";
import Greeting from "./components/Greetings";

const App = () => {
  return (
    <div>
      <Greeting name="Alice" />
      <Greeting name="Bob" />
    </div>
  );
};

export default App;
