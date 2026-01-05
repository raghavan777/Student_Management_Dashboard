import { useEffect, useState } from "react";
import API from "../services/api";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [coursesRes, enrollRes] = await Promise.all([
        API.get("/courses"),
        API.get("/enroll"),
      ]);
      setCourses(coursesRes.data);
      setEnrollments(enrollRes.data);
    } catch {
      alert("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addCourse = async () => {
    if (!title.trim()) return alert("Course title required");
    await API.post("/courses", { title });
    setTitle("");
    loadData();
  };

  const deleteCourse = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    await API.delete(`/courses/${id}`);
    loadData();
  };

  const editCourse = async (id, oldTitle) => {
    const newTitle = prompt("Edit course title", oldTitle);
    if (!newTitle?.trim()) return;
    await API.put(`/courses/${id}`, { title: newTitle });
    loadData();
  };

  const getEnrollCount = (courseId) =>
    enrollments.filter((e) => e.course?._id === courseId).length;

  return (
    <div className="courses-page">
      <h1>Courses</h1>
      <p className="books-subtitle">Manage courses and enrollments</p>

      <div className="card" style={{ marginBottom: 30 }}>
        <h3>Add New Course</h3>
        <input
          placeholder="Course Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={addCourse}>Add Course</button>
      </div>

      {loading ? (
        <p>Loading courses...</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
          }}
        >
          {courses.map((c) => (
            <div className="card" key={c._id}>
              <h3>{c.title}</h3>
              <p>
                Enrolled Students:{" "}
                <strong>{getEnrollCount(c._id)}</strong>
              </p>

              <div style={{ display: "flex", gap: 10 }}>
                <button className="edit" onClick={() => editCourse(c._id, c.title)}>
                  Edit
                </button>
                <button className="delete" onClick={() => deleteCourse(c._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
