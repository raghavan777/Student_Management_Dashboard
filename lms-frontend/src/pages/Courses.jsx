import { useEffect, useState } from "react";
import API from "../services/api";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  // LOAD COURSES + ENROLLMENTS (SYNC FIX)
  const loadData = async () => {
    try {
      setLoading(true);
      const [coursesRes, enrollRes] = await Promise.all([
        API.get("/courses"),
        API.get("/enroll"),
      ]);

      setCourses(coursesRes.data);
      setEnrollments(enrollRes.data);
    } catch (err) {
      console.error("Failed to load courses data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // CREATE
  const addCourse = async () => {
    if (!title.trim()) {
      alert("Course title is required");
      return;
    }

    try {
      await API.post("/courses", { title });
      setTitle("");
      loadData(); // 🔁 refresh everywhere
    } catch (err) {
      alert("Failed to add course");
    }
  };

  // DELETE
  const deleteCourse = async (id) => {
    if (!window.confirm("Delete this course?")) return;

    try {
      await API.delete(`/courses/${id}`);
      loadData(); // 🔁 refresh everywhere
    } catch (err) {
      alert("Failed to delete course");
    }
  };

  const editCourse = async (id, oldTitle) => {
    const newTitle = prompt("Edit course name", oldTitle);
    if (!newTitle) return;

    await API.put(`/courses/${id}`, { title: newTitle });
    loadData();
  };


  // COUNT STUDENTS PER COURSE
  const getEnrollCount = (courseId) =>
    enrollments.filter((e) => e.course._id === courseId).length;

  return (
    <div>
      <h1>Courses</h1>
      <p style={{ color: "#9e9e9e", marginBottom: "20px" }}>
        Manage available courses and enrollments
      </p>

      {/* ADD COURSE */}
      <div className="card" style={{ marginBottom: "30px" }}>
        <h3>Add New Course</h3>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            placeholder="Course Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button onClick={addCourse}>Add Course</button>
        </div>
      </div>

      {/* COURSES LIST */}
      {loading ? (
        <p>Loading courses...</p>
      ) : courses.length === 0 ? (
        <p>No courses available</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {courses.map((c) => (
            <div className="card" key={c._id}>
              <h3>{c.title}</h3>

              <p style={{ color: "#bdbdbd" }}>
                Enrolled Students:{" "}
                <strong>{getEnrollCount(c._id)}</strong>
              </p>

              <button
                className="delete"
                onClick={() => deleteCourse(c._id)}
              >
                Delete
              </button>
              <button className="edit" onClick={() => editCourse(c._id, c.title)}>
                Edit
              </button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
