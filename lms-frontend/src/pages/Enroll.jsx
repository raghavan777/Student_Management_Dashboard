import { useEffect, useState } from "react";
import API from "../services/api";

export default function Enroll() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");

  const [loading, setLoading] = useState(false);

  // 🔁 LOAD ALL DATA
  const loadData = async () => {
    try {
      setLoading(true);

      const [studentsRes, coursesRes, enrollRes] = await Promise.all([
        API.get("/students"),
        API.get("/courses"),
        API.get("/enroll"),
      ]);

      setStudents(studentsRes.data || []);
      setCourses(coursesRes.data || []);
      setEnrollments(enrollRes.data || []);
    } catch (err) {
      console.error("Failed to load enrollment data", err);
      alert("Failed to load enrollment data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ✅ CREATE ENROLLMENT
  const enrollStudent = async () => {
    if (!studentId || !courseId) {
      alert("Please select both student and course");
      return;
    }

    try {
      await API.post("/enroll", { studentId, courseId });
      setStudentId("");
      setCourseId("");
      loadData(); // refresh
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Student already enrolled or server error"
      );
    }
  };

  // ✅ DELETE ENROLLMENT (FIXED LOCATION)
  const deleteEnrollment = async (id) => {
    if (!window.confirm("Remove this enrollment?")) return;
    await API.delete(`/enroll/${id}`);
    loadData();
  };

  return (
    <div>
      <h1>Enroll Students</h1>
      <p style={{ color: "#9e9e9e", marginBottom: "20px" }}>
        Assign students to available courses
      </p>

      {/* CREATE SECTION */}
      <div className="card" style={{ marginBottom: "30px" }}>
        <h3>New Enrollment</h3>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          >
            <option value="">Select Student</option>
            {students.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>

          <select
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
          >
            <option value="">Select Course</option>
            {courses.map((c) => (
              <option key={c._id} value={c._id}>
                {c.title}
              </option>
            ))}
          </select>

          <button onClick={enrollStudent}>Enroll</button>
        </div>
      </div>

      {/* READ SECTION */}
      {loading ? (
        <p>Loading enrollments...</p>
      ) : enrollments.length === 0 ? (
        <p>No enrollments found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Enrolled On</th>
              <th>Action</th> {/* ✅ ADDED */}
            </tr>
          </thead>
          <tbody>
            {enrollments.map((e) => (
              <tr key={e._id}>
                <td>{e.student?.name || "N/A"}</td>
                <td>{e.course?.title || "N/A"}</td>
                <td>
                  {e.createdAt
                    ? new Date(e.createdAt).toLocaleDateString()
                    : "-"}
                </td>
                <td>
                  <button
                    className="delete"
                    onClick={() => deleteEnrollment(e._id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
