const express = require("express");
const Enrollment = require("../models/Enrollment");

const router = express.Router();

// CREATE ENROLLMENT
router.post("/", async (req, res) => {
  try {
    const { studentId, courseId } = req.body;

    const enrollment = await Enrollment.create({
      student: studentId,
      course: courseId,
    });

    res.status(201).json(enrollment);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        message: "Student already enrolled in this course",
      });
    }
    res.status(500).json({ message: "Enrollment failed" });
  }
});

// READ ALL ENROLLMENTS (IMPORTANT)
router.get("/", async (req, res) => {
  const enrollments = await Enrollment.find()
    .populate("student", "name")
    .populate("course", "title");

  res.json(enrollments);
});

// READ ENROLLMENTS BY COURSE
router.get("/course/:courseId", async (req, res) => {
  const enrollments = await Enrollment.find({
    course: req.params.courseId,
  }).populate("student", "name");

  res.json(enrollments);
});

// DELETE enrollment
router.delete("/:id", async (req, res) => {
  try {
    await Enrollment.findByIdAndDelete(req.params.id);
    res.json({ message: "Enrollment removed" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete enrollment" });
  }
});

module.exports = router;
