import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (!username || !password || !confirmPassword) {
      alert("Please fill out all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = storedUsers.find((user) => user.username === username);
    if (userExists) {
      alert("Username already exists.");
      return;
    }

    const newUser = { username, password };
    storedUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(storedUsers));
    localStorage.setItem("token", "true");

    navigate("/todolist/1");
  };

  return (
    <form onSubmit={handleRegister}>
      <h1>Register</h1>

      <label htmlFor="username">Username</label>
      <input
        type="text"
        id="username"
        value={username}
        placeholder="Enter username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <label htmlFor="password">Password</label>
      <input
        type="password"
        id="password"
        value={password}
        placeholder="Enter password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <label htmlFor="confirmPassword">Confirm Password</label>
      <input
        type="password"
        id="confirmPassword"
        value={confirmPassword}
        placeholder="Confirm password"
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <button type="submit">Register</button>
    </form>
  );
}

export default RegisterForm;
