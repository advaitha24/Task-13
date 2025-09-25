
import React, { useState } from "react";

export default function AddUserForm({ onSubmit, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return alert("Fill all fields");
    onSubmit({ name: name.trim(), email: email.trim(), profilePic: "" });
    // onSubmit is expected to close form (as in parent), but we also call onClose to be safe
    // onClose();
  };

  return (
    <div className="modal">
      <form onSubmit={handleSubmit}>
        <h3>Add Employee</h3>
        <label>Name: <input value={name} onChange={e => setName(e.target.value)} /></label>
        <label>Email: <input value={email} onChange={e => setEmail(e.target.value)} /></label>
        <div>
          <button type="submit">Add</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
