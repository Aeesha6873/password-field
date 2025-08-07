import React from "react";
import { generateRandomPassword } from "../data/utils";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Form() {
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [staySignedIn, setStaySignedIn] = React.useState(false);

  function toggleVisibility() {
    setShowPassword(!showPassword);
  }

  function toggleStaySignedIn() {
    setStaySignedIn(!staySignedIn);
  }

  function handleResetPassword() {
    const newPassword = generateRandomPassword();
    setPassword(newPassword);
  }

  return (
    <form className="form-section" onSubmit={(e) => e.preventDefault()}>
      <div className="input-group">
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="input-field"
        />
        <button type="button" onClick={toggleVisibility} className="eye-button">
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>
      <div className="signin">
        <div
          className={`toggle-label ${staySignedIn ? "active" : ""}`}
          onClick={toggleStaySignedIn}>
          <div className={`toggle-switch ${staySignedIn ? "on" : ""}`}></div>
          Stay signed in
        </div>

        <button className="continue-button">Continue</button>
      </div>

      <button
        type="button"
        onClick={handleResetPassword}
        className="reset-link">
        Reset password
      </button>
    </form>
  );
}
