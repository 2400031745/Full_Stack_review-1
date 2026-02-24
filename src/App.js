import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";

function App() {
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  const [events, setEvents] = useState(
    JSON.parse(localStorage.getItem("events")) || []
  );

  const [registered, setRegistered] = useState(
    JSON.parse(localStorage.getItem("registered")) || []
  );

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
    localStorage.setItem("registered", JSON.stringify(registered));
    localStorage.setItem("role", role);
    localStorage.setItem("theme", theme);
    document.body.className = theme;
  }, [events, registered, role, theme]);

  return (
    <Router>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Login setRole={setRole} />} />

        <Route path="/admin"
          element={role === "admin"
            ? <AdminDashboard events={events} setEvents={setEvents} theme={theme} setTheme={setTheme} />
            : <Navigate to="/" />
          }
        />

        <Route path="/student"
          element={role === "student"
            ? <StudentDashboard events={events} setEvents={setEvents} registered={registered} setRegistered={setRegistered} theme={theme} setTheme={setTheme} />
            : <Navigate to="/" />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;