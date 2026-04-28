const router = require("express").Router();
const Appointment = require("../models/Appointment");

router.post("/book", async (req, res) => {
  const booking = new Appointment(req.body);
  await booking.save();
  res.send("Appointment Booked");
});

router.get("/", async (req, res) => {
  const data = await Appointment.find();
  res.send(data);
});

module.exports = router;
