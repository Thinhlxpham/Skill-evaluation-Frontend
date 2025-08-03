import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import "../../assets/App.css";
import AddTodoList from "./AddTodoList";

function App() {
  const isAuthenticated = () => !!localStorage.getItem("token");

  const Private = ({ element }) => {
    return isAuthenticated() ? element : <Navigate to="/login" />;
  };

  const token = localStorage.getItem("token");

  return (
    <Router>
      <nav>
        {token ? (
          <>
            <Link to="/todolist/1">My Todo List</Link> {" | "}
            <button
              onClick={() => {
                localStorage.removeItem("token");
                window.location.href = "/login";
              }}
              className="logout-form"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link> {" | "}
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route
          path="/todolist/1"
          element={<Private element={<AddTodoList />} />}
        />
      </Routes>
    </Router>
  );
}
export default App;
