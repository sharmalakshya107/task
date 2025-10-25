const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

router.get("/", async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (page - 1) * limit;
  const employee = await Employee.find().skip(skip).limit(Number(limit));
  const total = await Employee.countDocuments();
  res.json({ total, employee });
});

router.post("/", async (req, res) => {
  try {
    const emp = new Employee(req.body);
    await emp.save();
    res.json(emp);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const emp = new Employee(req.body);
    console.log("Post request body:", req.body);
    await emp.save();
    res.status(201).json(emp);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
