// ProfileCard.jsx
import React from "react";
import "./ProfileCard.css"; // External CSS

const ProfileCard = ({ name, age, location }) => {
  // Inline styling for the card container
  const inlineStyle = {
    padding: "20px",
    borderRadius: "12px",
    width: "300px",
    textAlign: "center",
    backgroundColor: "#fdfdfd",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    margin: "20px auto",
  };

  return (
    <div style={inlineStyle} className="profile-card">
      <h2 className="profile-name">{name}</h2>
      <p className="profile-age">Age: {age}</p>
      <p className="profile-location">Location: {location}</p>
    </div>
  );
};

export default ProfileCard;
