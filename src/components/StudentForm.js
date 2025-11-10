import React, { useState } from "react";

function StudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (firstName && lastName && email) {
      onAdd({ firstName , lastName, email });
      setName("");
      setEmail("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Student Name"
        value={firstName}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Student Name"
        value={lastName}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Student Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit">Add Student</button>
    </form>
  );
}

export default StudentForm;