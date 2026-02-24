import React, { useState } from "react";

function EventList({ events, deleteEvent, registerEvent, setEditEventData }) {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("");

    const categories = [...new Set(events.map((e) => e.category))];

    const filteredEvents = events.filter((event) =>
        event.name.toLowerCase().includes(search.toLowerCase()) &&
        (filter ? event.category === filter : true)
    );

    return (
        <div>
            <input type="text" placeholder="Search"
                value={search} onChange={(e) => setSearch(e.target.value)} />

            <select onChange={(e) => setFilter(e.target.value)}>
                <option value="">All Categories</option>
                {categories.map((cat, i) => (
                    <option key={i}>{cat}</option>
                ))}
            </select>

            {filteredEvents.map((event) => (
                <div key={event.id} className="card">
                    <h3>{event.name}</h3>
                    <p>Category: {event.category}</p>
                    <p>Capacity: {event.students}/{event.capacity}</p>
                    <p>Deadline: {event.deadline}</p>

                    {deleteEvent && (
                        <>
                            <button onClick={() => setEditEventData(event)}>Edit</button>
                            <button onClick={() => deleteEvent(event.id)}>Delete</button>
                        </>
                    )}

                    {registerEvent && (
                        <button onClick={() => registerEvent(event)}>
                            Register
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}

export default EventList;