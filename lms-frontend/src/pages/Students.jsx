import { useEffect, useState } from "react";
import API from "../services/api";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  // LOAD STUDENTS (READ)
  const loadStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // CREATE
  const addStudent = async () => {
    if (!name.trim()) {
      alert("Enter student name");
      return;
    }
    await API.post("/students", { name });
    setName("");
    loadStudents();
  };

  // DELETE
  const deleteStudent = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    await API.delete(`/students/${id}`);
    loadStudents();
  };

  // UPDATE
  const updateStudent = async () => {
    if (!editName.trim()) {
      alert("Name cannot be empty");
      return;
    }
    await API.put(`/students/${editId}`, { name: editName });
    setEditId(null);
    setEditName("");
    loadStudents();
  };

  return (
    <div>
      <h1>Students</h1>

      {/* CREATE SECTION */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={addStudent}>Add Student</button>
      </div>

      {/* READ TABLE */}
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="2">No students found</td>
            </tr>
          ) : (
            students.map((s) => (
              <tr key={s._id}>
                <td>
                  {editId === s._id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    s.name
                  )}
                </td>

                <td>
                  {editId === s._id ? (
                    <>
                      <button className="edit" onClick={updateStudent}>
                        Save
                      </button>
                      <button
                        className="delete"
                        onClick={() => {
                          setEditId(null);
                          setEditName("");
                        }}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="edit"
                        onClick={() => {
                          setEditId(s._id);
                          setEditName(s.name);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="delete"
                        onClick={() => deleteStudent(s._id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
