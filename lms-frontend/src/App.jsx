import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Students from "./pages/Students";
import Enroll from "./pages/Enroll";
import Books from "./pages/Books";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/students" element={<Students />} />
            <Route path="/enroll" element={<Enroll />} />
            <Route path="/books" element={<Books />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
