// src/components/PersonalProfile.js
import React from "react";
import ProfileHeader from "./ProfileHeader";
import ProfileBio from "./ProfileBio";
import ProfileLinks from "./ProfileLinks";
import "./PersonalProfile.css";

function PersonalProfile() {
  const profile = {
    imageSrc: "https://via.placeholder.com/150",
    name: "John Doe",
    bio:
      "Hello! I'm John, a software developer passionate about building web applications. I love exploring new technologies and collaborating with teams to create impactful products. When I'm not coding, you'll find me hiking, reading, or playing video games.",
    socialLinks: [
      { platform: "LinkedIn", url: "https://www.linkedin.com/in/johndoe" },
      { platform: "GitHub", url: "https://github.com/johndoe" },
      { platform: "Email", url: "mailto:johndoe@example.com" },
    ],
  };

  return (
    <div className="profile-container">
      <ProfileHeader imageSrc={profile.imageSrc} name={profile.name} />
      <ProfileBio bio={profile.bio} />
      <ProfileLinks links={profile.socialLinks} />
    </div>
  );
}

export default PersonalProfile;

