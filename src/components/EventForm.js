import React, { useState, useEffect } from "react";

function EventForm({ addEvent, editEventData, updateEvent }) {
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [capacity, setCapacity] = useState("");
    const [deadline, setDeadline] = useState("");

    useEffect(() => {
        if (editEventData) {
            setName(editEventData.name);
            setCategory(editEventData.category);
            setCapacity(editEventData.capacity);
            setDeadline(editEventData.deadline);
        }
    }, [editEventData]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editEventData) {
            updateEvent({ ...editEventData, name, category, capacity, deadline });
        } else {
            addEvent({ name, category, capacity, deadline });
        }

        setName("");
        setCategory("");
        setCapacity("");
        setDeadline("");
    };

    return (
        <div className="card">
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Event Name" value={name}
                    onChange={(e) => setName(e.target.value)} required />

                <input type="text" placeholder="Category" value={category}
                    onChange={(e) => setCategory(e.target.value)} required />

                <input type="number" placeholder="Capacity" value={capacity}
                    onChange={(e) => setCapacity(e.target.value)} required />

                <input type="date" value={deadline}
                    onChange={(e) => setDeadline(e.target.value)} required />

                <button className="primary">
                    {editEventData ? "Update Event" : "Add Event"}
                </button>
            </form>
        </div>
    );
}

export default EventForm;