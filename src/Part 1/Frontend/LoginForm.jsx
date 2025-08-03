import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    const userFound = storedUsers.find(
      (user) => user.username === username && user.password === password
    );

    if (!username || !password) {
      alert("Please enter both username and password.");
      return;
    }

    if (userFound) {
      localStorage.setItem("token", "true");
      navigate("/todolist/1");
    } else {
      alert("Invalid username or password.");
    }
    navigate("/todolist/1");
  };

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    const newUser = { username, password };
    storedUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(storedUsers));
    localStorage.setItem("token", "true");
  }, []);

  return (
    <form onSubmit={handleSubmit}>
      <h1>Login</h1>
      <label htmlFor="username">UserName</label>
      <input
        type="text"
        id="username"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUserName(e.target.value)}
      />
      <label htmlFor="password">Password</label>
      <input
        type="password"
        id="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default LoginForm;
