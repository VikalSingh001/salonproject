const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  clientId: String,
  stylistId: String,
  service: String,
  date: String,
  time: String
});

module.exports = mongoose.model("Appointment", appointmentSchema);
