// App.jsx
import React from "react";
import ProfileCard from "./components/ProfileCard";

const App = () => {
  return (
    <div>
      <ProfileCard name="John Doe" age={28} location="New York" />
      <ProfileCard name="Alice Smith" age={25} location="London" />
    </div>
  );
};

export default App;
