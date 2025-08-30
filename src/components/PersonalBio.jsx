// PersonalBio.jsx
import React from "react";
import "./PersonalBio.css"; // Import external CSS

const PersonalBio = ({ name, age, bio }) => {
  return (
    <div className="bio-card">
      <h2 className="bio-name">{name}</h2>
      <p className="bio-age">Age: {age}</p>
      <p className="bio-text">{bio}</p>
    </div>
  );
};

export default PersonalBio;
