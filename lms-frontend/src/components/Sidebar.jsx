import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>Admin Panel</h2>

      <ul>
        <li>
          <NavLink to="/" end>
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/courses">
            Courses
          </NavLink>
        </li>

        <li>
          <NavLink to="/students">
            Students
          </NavLink>
        </li>

        <li>
          <NavLink to="/enroll">
            Enroll
          </NavLink>
        </li>

        <li>
          <NavLink to="/books">
            Books
          </NavLink>
        </li>
      </ul>
    </aside>
  );
}

<button
  style={{ marginTop: "30px", width: "100%" }}
  onClick={() => document.body.classList.toggle("dark-mode")}
>
  🌗 Toggle Theme
</button>
