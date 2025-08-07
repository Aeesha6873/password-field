import React from "react";
import profile from "../images/profile.jpg";

export default function UserProfile() {
  return (
    <div className="profile-section">
      <img src={profile} alt="User" className="avatar" />
      <div>
        <div className="account-type">Business Account</div>
        <div className="account-name">Aisha Abdullahi</div>
      </div>
    </div>
  );
}
