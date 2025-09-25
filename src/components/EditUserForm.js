
import React, { useState, useEffect } from "react";

export default function EditUserForm({ user, onSubmit, onClose }) {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  useEffect(() => {
    setName(user?.name || "");
    setEmail(user?.email || "");
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return alert("Fill all fields");
    onSubmit({ id: user.id, name: name.trim(), email: email.trim(), profilePic: user.profilePic || "" });
  };

  return (
    <div className="modal">
      <form onSubmit={handleSubmit}>
        <h3>Edit Employee</h3>
        <label>Name: <input value={name} onChange={e => setName(e.target.value)} /></label>
        <label>Email: <input value={email} onChange={e => setEmail(e.target.value)} /></label>
        <div>
          <button type="submit">Save</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
