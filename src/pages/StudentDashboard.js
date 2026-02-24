import React from "react";
import EventList from "../components/EventList";
import RegisteredList from "../components/RegisteredList";
import { useNavigate } from "react-router-dom";
function StudentDashboard({ events, setEvents, registered, setRegistered }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/");
    };
    const registerEvent = (event) => {
        const today = new Date();
        const deadline = new Date(event.deadline);

        if (today > deadline) {
            alert("Registration Closed! Deadline Passed.");
            return;
        }

        if (event.students >= event.capacity) {
            alert("Event Full!");
            return;
        }

        const alreadyRegistered = registered.find(e => e.id === event.id);

        if (!alreadyRegistered) {
            const updatedEvents = events.map(e =>
                e.id === event.id ? { ...e, students: e.students + 1 } : e
            );

            setEvents(updatedEvents);
            setRegistered([...registered, event]);
        } else {
            alert("Already Registered!");
        }
    };

    return (
        <div className="dashboard">
            <div className="sidebar">
                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
                <h2>STUDENT</h2>
            </div>

            <div className="main-content">
                <h1>Available Events</h1>
                <EventList events={events} registerEvent={registerEvent} />
                <RegisteredList registered={registered} />
            </div>
        </div>
    );
}

export default StudentDashboard;