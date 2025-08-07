import React from "react";
import Header from "./components/Header";
import UserProfile from "./components/UserProfile";
import Form from "./components/Form";

export default function App() {
  return (
    <div className="form-container">
      <Header />
      <UserProfile />
      <Form />
    </div>
  );
}
