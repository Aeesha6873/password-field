import React from "react";
import Header from "./Header";
import UserProfile from "./UserProfile";
import Form from "./Form";

export default function PasswordForm() {
  return (
    <div className="form-container">
      <Header />
      <UserProfile />
      <Form />
    </div>
  );
}
