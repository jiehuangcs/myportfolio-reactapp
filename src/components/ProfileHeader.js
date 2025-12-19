// src/components/ProfileHeader.js
import React from "react";
import "./ProfileHeader.css";

function ProfileHeader({ imageSrc, name }) {
  return (
    <div className="profile-header">
      <img src={imageSrc} alt="Profile" className="profile-image" />
      <h1 className="profile-name">{name}</h1>
    </div>
  );
}

export default ProfileHeader;

