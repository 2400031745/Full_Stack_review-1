import React from "react";

function RegisteredList({ registered }) {
    return (
        <div>
            <h2>Your Registered Activities</h2>
            {registered.map((event) => (
                <div key={event.id} className="card">
                    <p>{event.name} - {event.category}</p>
                </div>
            ))}
        </div>
    );
}

export default RegisteredList;