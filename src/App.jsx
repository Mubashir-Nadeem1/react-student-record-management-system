import { useEffect, useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [course, setCourse] = useState("");
  const [email, setEmail] = useState("");

  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  const [error, setError] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const showToast = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      name.trim() === "" ||
      rollNo.trim() === "" ||
      course.trim() === "" ||
      email.trim() === ""
    ) {
      setError("All fields are required!");
      return;
    }

    if (editId) {
      const updatedStudents = students.map((student) =>
        student.id === editId
          ? { ...student, name, rollNo, course, email }
          : student
      );

      setStudents(updatedStudents);
      setEditId(null);
      showToast("Student record updated successfully!");
    } else {
      const newStudent = {
        id: Date.now(),
        name,
        rollNo,
        course,
        email,
      };

      setStudents([...students, newStudent]);
      showToast("Student record added successfully!");
    }

    setName("");
    setRollNo("");
    setCourse("");
    setEmail("");
    setError("");
  };

  const deleteStudent = (id) => {
    const filteredStudents = students.filter((student) => student.id !== id);
    setStudents(filteredStudents);
    showToast("Student record deleted successfully!");
  };

  const editStudent = (student) => {
    setEditId(student.id);
    setName(student.name);
    setRollNo(student.rollNo);
    setCourse(student.course);
    setEmail(student.email);
  };

  const cancelEdit = () => {
    setEditId(null);
    setName("");
    setRollNo("");
    setCourse("");
    setEmail("");
    setError("");
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(search.toLowerCase()) ||
    student.course.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      {toast && <div className="toast">{toast}</div>}

      <h1>Student Record Management System</h1>

      <form className="student-form" onSubmit={handleSubmit}>
        <h2>{editId ? "Update Student" : "Add Student"}</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter roll number"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter course name"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="form-actions">
          <button type="submit">
            {editId ? "Update Record" : "Add Record"}
          </button>

          {editId && (
            <button type="button" className="cancel-btn" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="records">
        <div className="records-header">
          <h2>Student Records</h2>

          <input
            type="text"
            className="search-input"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredStudents.length === 0 ? (
          <p className="empty">No records found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll No</th>
                <th>Course</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.rollNo}</td>
                  <td>{student.course}</td>
                  <td>{student.email}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editStudent(student)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;