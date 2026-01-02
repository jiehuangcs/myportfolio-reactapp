// src/components/ProfileBio.js
import React from "react";
import "./ProfileBio.css";

function ProfileBio({ bio }) {
  return (
    <div className="profile-bio">
      <p>{bio}</p>
    </div>
  );
}

export default ProfileBio;

