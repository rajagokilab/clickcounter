// App.jsx
import React from "react";
import PersonalBio from "./components/PersonalBio";

const App = () => {
  return (
    <div>
      <PersonalBio
        name="John Doe"
        age={25}
        bio="I am a web developer passionate about building interactive user interfaces and learning new technologies."
      />
    </div>
  );
};

export default App;
