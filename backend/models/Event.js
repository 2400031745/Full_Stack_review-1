const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
    name: String,
    category: String,
    capacity: Number,
    deadline: Date,
    students: { type: Number, default: 0 }
});

module.exports = mongoose.model("Event", eventSchema);