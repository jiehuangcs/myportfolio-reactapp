// src/components/ProfileLinks.js
import React from "react";
import "./ProfileLinks.css";

function ProfileLinks({ links }) {
  return (
    <div className="profile-links">
      <h3>Connect with me:</h3>
      <ul>
        {links.map((link, index) => (
          <li key={index}>
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              {link.platform}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProfileLinks;

