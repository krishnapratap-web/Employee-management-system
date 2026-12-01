const express = require("express");
const router = express.Router();

const Employee = require("../models/employee");

router.post("/add", async (req, res) => {
  try {
    const employee = new Employee(req.body);
    await employee.save();
    res.status(201).json({
      message: "Employee Added Successfully",
      employee,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/employees", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.status(200).json({
      employees,
    });
  } catch (error) {
    res.status(500).json({
      message: "error message",
    });
  }
});

router.put("/update/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!employee) {
      return res.status(404).json({
        message: "Employee not Found",
      });
    }
    res.status(200).json({
      message: "Employee Updated Successfully",
      employee,
    });
  } catch (error) {
    res.status(500).json({
      message: "error message",
    });
  }
});

router.delete("/delete/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }
    res.status(200).json({
      message: "Employee Deleted Succesfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "error message",
    });
  }
});

module.exports = router;
