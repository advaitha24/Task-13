// src/components/EmployeeView.js
import React, { useState } from "react";

export default function EmployeeView() {
  const [employees, setEmployees] = useState([
    { id: "1", name: "Advaitha", age: 24, language: "JavaScript" },
    { id: "2", name: "ashritha", age: 27, language: "Python" },
    { id: "3", name: "Vyshnavi", age: 25, language: "React" },
    { id: "4", name: "Supraja", age: 26, language: "Java" },
  ]);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [language, setLanguage] = useState("");
  const [editingId, setEditingId] = useState(null); // track which employee is being edited

  const handleAddOrUpdate = () => {
    if (!name || !age || !language) return alert("Please fill all fields");

    if (editingId) {
      // Update existing employee
      const updatedEmployees = employees.map((emp) =>
        emp.id === editingId ? { id: editingId, name, age, language } : emp
      );
      setEmployees(updatedEmployees);
      setEditingId(null); // reset edit mode
    } else {
      // Add new employee
      const newEmployee = {
        id: Date.now().toString(),
        name,
        age,
        language,
      };
      setEmployees([...employees, newEmployee]);
    }

    // Clear form
    setName("");
    setAge("");
    setLanguage("");
  };

  const handleDelete = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
    if (editingId === id) {
      // Reset form if currently editing the deleted employee
      setName("");
      setAge("");
      setLanguage("");
      setEditingId(null);
    }
  };

  const handleEdit = (id) => {
    const emp = employees.find((e) => e.id === id);
    if (emp) {
      setName(emp.name);
      setAge(emp.age);
      setLanguage(emp.language);
      setEditingId(id); // mark this employee as being edited
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ color: "#2c3e50", textAlign: "center" }}>
        Employee CRUD with React (State-based)
      </h1>

      {/* Input Form */}
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ margin: "5px", padding: "8px" }}
        />
        <input
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={{ margin: "5px", padding: "8px" }}
        />
        <input
          placeholder="Language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{ margin: "5px", padding: "8px" }}
        />
        <button
          onClick={handleAddOrUpdate}
          style={{
            backgroundColor: editingId ? "#f39c12" : "#27ae60",
            color: "white",
            padding: "8px 15px",
            border: "none",
            cursor: "pointer",
          }}
        >
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      {/* Employee Table */}
      <table
        style={{
          width: "80%",
          margin: "0 auto",
          borderCollapse: "collapse",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#34495e", color: "white" }}>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Age</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              Language
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp, index) => (
            <tr
              key={emp.id}
              style={{
                backgroundColor: index % 2 === 0 ? "#ecf0f1" : "#fdfefe",
              }}
            >
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {emp.name}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {emp.age}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {emp.language}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                <button
                  onClick={() => handleEdit(emp.id)}
                  style={{
                    marginRight: "10px",
                    padding: "5px 10px",
                    backgroundColor: "#2980b9",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(emp.id)}
                  style={{
                    padding: "5px 10px",
                    backgroundColor: "#c0392b",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
