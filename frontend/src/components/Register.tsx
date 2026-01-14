import { useState } from "react";
import { registerUser } from "../api/authApi";

interface Props {
  onRegistered: () => void;
}

export default function Register({ onRegistered }: Props) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      if (!username || !email || !password) {
        alert("All fields are required");
        return;
      }
      await registerUser({ username, email, password });
      alert("Registration successful. Please login.");
      setUsername(""); setEmail(""); setPassword("");
      onRegistered(); // move to login stage
    } catch (err: any) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Register</h2>
      <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} /><br/><br/>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><br/><br/>
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} /><br/><br/>
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}
