import React from "react";
import EventForm from "../components/EventForm";
import EventList from "../components/EventList";
import ThemeToggle from "../components/ThemeToggle";
import AnalyticsChart from "../components/AnalyticsChart";
import { useNavigate } from "react-router-dom";
function AdminDashboard({ events, setEvents, theme, setTheme }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/");
    };
    const addEvent = (event) => {
        setEvents([...events, { ...event, id: Date.now(), students: 0 }]);
    };

    return (
        <div className="dashboard">
            <div className="sidebar">
                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
                <h2>ADMIN PANEL</h2>
                <ThemeToggle theme={theme} setTheme={setTheme} />
            </div>

            <div className="main-content">
                <h1 style={{ marginBottom: "30px" }}>Event Analytics</h1>

                <div className="stats-box">
                    <div className="stat">
                        Total Events <br /> {events.length}
                    </div>
                    <div className="stat">
                        Total Registrations <br />
                        {events.reduce((sum, e) => sum + e.students, 0)}
                    </div>
                </div>

                <AnalyticsChart events={events} />

                <EventForm addEvent={addEvent} />
                <EventList events={events} setEvents={setEvents} />
            </div>
        </div>
    );
}

export default AdminDashboard;