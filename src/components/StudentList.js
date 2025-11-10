import React from "react";

function StudentList({ students }) {
  return (
    <ul>
      {students.map((s, index) => (
        <li key={index}>
          {s.name} - {s.email}
        </li>
      ))}
    </ul>
  );
}

export default StudentList;