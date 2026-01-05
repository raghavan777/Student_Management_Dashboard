import { useEffect, useState } from "react";
import API from "../services/api";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  const loadStudents = async () => {
    const res = await API.get("/students");
    setStudents(res.data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const addStudent = async () => {
    if (!name.trim()) return alert("Enter student name");
    await API.post("/students", { name });
    setName("");
    loadStudents();
  };

  const deleteStudent = async (id) => {
    if (!window.confirm("Delete student?")) return;
    await API.delete(`/students/${id}`);
    loadStudents();
  };

  const updateStudent = async () => {
    if (!editName.trim()) return;
    await API.put(`/students/${editId}`, { name: editName });
    setEditId(null);
    setEditName("");
    loadStudents();
  };

  return (
    <div className="students-page">
      <h1>Students</h1>

      <div className="card" style={{ marginBottom: 20 }}>
        <input
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={addStudent}>Add Student</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="2" className="empty-state">No students found</td>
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
                      <button className="edit" onClick={updateStudent}>Save</button>
                      <button
                        className="delete"
                        onClick={() => setEditId(null)}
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
