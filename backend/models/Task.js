const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  assignedTo: String,
  status: { type: String, default: "Todo" }
});

module.exports = mongoose.model("Task", taskSchema);