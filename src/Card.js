import React from "react";
import "./Card.css";
import profilePic from "./Profile.jpg";

function Card() {
  return (
    <div className="card">
      <img src={profilePic} alt="Profile" className="profile-img" />
      <h2>Umaima Gull</h2>
      <p>Web Developer who loves creating modern and responsive websites.</p>
      <button className="follow-btn">Follow</button>
    </div>
  );
}

export default Card;
