import { useEffect, useState } from "react";
import API from "../services/api";

export default function Enroll() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");

  const loadData = async () => {
    const [s, c, e] = await Promise.all([
      API.get("/students"),
      API.get("/courses"),
      API.get("/enroll"),
    ]);
    setStudents(s.data);
    setCourses(c.data);
    setEnrollments(e.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const enrollStudent = async () => {
    if (!studentId || !courseId) return alert("Select both fields");
    await API.post("/enroll", { studentId, courseId });
    setStudentId("");
    setCourseId("");
    loadData();
  };

  const deleteEnrollment = async (id) => {
    if (!window.confirm("Remove enrollment?")) return;
    await API.delete(`/enroll/${id}`);
    loadData();
  };

  return (
    <div className="enroll-page">
      <h1>Enrollments</h1>

      <div className="card" style={{ marginBottom: 30 }}>
        <select value={studentId} onChange={(e) => setStudentId(e.target.value)}>
          <option value="">Select Student</option>
          {students.map((s) => (
            <option key={s._id} value={s._id}>{s.name}</option>
          ))}
        </select>

        <select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
          <option value="">Select Course</option>
          {courses.map((c) => (
            <option key={c._id} value={c._id}>{c.title}</option>
          ))}
        </select>

        <button onClick={enrollStudent}>Enroll</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Course</th>
            <th>Date</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {enrollments.map((e) => (
            <tr key={e._id}>
              <td>{e.student?.name}</td>
              <td>{e.course?.title}</td>
              <td>{new Date(e.createdAt).toLocaleDateString()}</td>
              <td>
                <button className="delete" onClick={() => deleteEnrollment(e._id)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
