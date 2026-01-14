import { useState } from "react";
import { updateEmail, updatePassword } from "../api/authApi";

export default function UpdateProfile() {
  const user = JSON.parse(localStorage.getItem("user")!);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div>
      <h2>Update Profile</h2>

      <input placeholder="New Email" onChange={e => setEmail(e.target.value)} />
      <button onClick={() => updateEmail(user.id, email)}>Update Email</button>

      <input type="password" placeholder="New Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={() => updatePassword(user.id, password)}>
        Update Password
      </button>
    </div>
  );
}
