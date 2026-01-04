import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div style={{ width: "220px", padding: "20px", background: "#1e1e1e", color: "#fff", height: "100vh" }}>
      <h2>Admin Panel</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li><NavLink to="/" style={linkStyle}>Dashboard</NavLink></li>
        <li><NavLink to="/courses" style={linkStyle}>Courses</NavLink></li>
        <li><NavLink to="/students" style={linkStyle}>Students</NavLink></li>
        <li><NavLink to="/enroll" style={linkStyle}>Enroll</NavLink></li>
        <li><NavLink to="/books">Books</NavLink></li>

      </ul>
    </div>
  );
}

const linkStyle = {
  display: "block",
  color: "#90caf9",
  textDecoration: "none",
  margin: "10px 0"
};
