import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    students: 0,
    courses: 0,
    enrollments: 0,
    books: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      const [s, c, e, b] = await Promise.all([
        API.get("/students"),
        API.get("/courses"),
        API.get("/enroll"),
        API.get("/books"),
      ]);

      setStats({
        students: s.data.length,
        courses: c.data.length,
        enrollments: e.data.length,
        books: b.data.length,
      });
    };
    loadStats();
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>

      <div className="welcome-banner">
        <div>
          <h1>Welcome to LMS Dashboard 🎓</h1>
          <p>Manage students, courses, enrollments and library books</p>
        </div>
      </div>

      <div className="dashboard-cards">
        <div className="card stat students">
          <p>Students</p>
          <h3>{stats.students}</h3>
      </div>

      <div className="card stat courses">
        <p>Courses</p>
        <h3>{stats.courses}</h3>
      </div>

      <div className="card stat enrollments">
        <p>Enrollments</p>
        <h3>{stats.enrollments}</h3>
      </div>

      <div className="card stat books">
        <p>Books</p>
        <h3>{stats.books}</h3>
      </div>
    </div>

    </div>
  );
}
