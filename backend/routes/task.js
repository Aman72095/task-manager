const router = require("express").Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");

router.post("/create", auth, async (req,res)=>{
  const task = new Task(req.body);
  await task.save();
  res.send(task);
});

router.get("/", auth, async (req,res)=>{
  const tasks = await Task.find();
  res.send(tasks);
});

module.exports = router;