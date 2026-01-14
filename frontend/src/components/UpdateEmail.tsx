import { useState } from "react";
import { updateEmail } from "../api/authApi";

interface Props {
  user: { id: number; email: string };
  onUpdate: () => void; // callback to go back to register
}

export default function UpdateEmail({ user, onUpdate }: Props) {
  const [email, setEmail] = useState(user.email);

  const handleUpdate = async () => {
    try {
      await updateEmail(user.id, email);
      alert("Email updated successfully!");
      onUpdate(); // back to register page
    } catch (err: any) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div>
      <h2>Update Email</h2>
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} /><br/>
      <button onClick={handleUpdate}>Save</button>
    </div>
  );
}
