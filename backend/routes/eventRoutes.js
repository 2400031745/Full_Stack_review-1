const express = require("express");
const Event = require("../models/Event");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, async (req, res) => {
    const event = await Event.create(req.body);
    res.json(event);
});

router.get("/", protect, async (req, res) => {
    const events = await Event.find();
    res.json(events);
});

module.exports = router;