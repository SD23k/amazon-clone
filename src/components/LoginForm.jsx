import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginForm({ onLogin }) {
  const id = React.useId();
  const usernameId = `${id}-username`;
  const passwordId = `${id}-password`;

  const [inputName, setInputName] = useState("");
  const [inputPassword, setInputPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(inputName);
    setInputName("");
    setInputPassword("");
    navigate("/");
  };

  return (
    <div className="login-form-container">
      <div className="login-form">
        <form name="loginForm" onSubmit={handleSubmit}>
          <input
            id={usernameId}
            name="username"
            type="text"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="Enter your name"
            className="login-input"
            required
          />

          <input
            id={passwordId}
            name="password"
            type="password"
            value={inputPassword}
            onChange={(e) => setInputPassword(e.target.value)}
            placeholder="Enter your password"
            className="login-input"
            required
          />
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
