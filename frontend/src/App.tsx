import { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import UpdateEmail from "./components/UpdateEmail";

interface User {
  id: number;
  username: string;
  email: string;
}

type Stage = "register" | "login" | "dashboard" | "updateEmail";

export default function App() {
  const [stage, setStage] = useState<Stage>("register"); // control app flow
  const [user, setUser] = useState<User | null>(null);

  // Called after registration
  const handleRegistered = () => {
    setStage("login");
  };

  // Called after login
  const handleLoggedIn = (u: User) => {
    setUser(u);
    setStage("dashboard");
  };

  // Called after updating email
  const handleEmailUpdated = () => {
    setUser(null);
    setStage("register"); // go back to registration page
  };

  return (
    <div style={{ padding: "20px" }}>
      {stage === "register" && <Register onRegistered={handleRegistered} />}

      {stage === "login" && <Login onLogin={handleLoggedIn} />}

      {stage === "dashboard" && user && (
        <div>
          <h2>Welcome, {user.username}</h2>
          <p>Email: {user.email}</p>
          <button onClick={() => setStage("updateEmail")}>Update Email</button>
        </div>
      )}

      {stage === "updateEmail" && user && (
        <UpdateEmail user={user} onUpdate={handleEmailUpdated} />
      )}
    </div>
  );
}
