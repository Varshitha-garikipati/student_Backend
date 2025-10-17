const { ObjectId } = require("mongodb");
const { connectDB } = require("../config/db");
async function registerStudent(req, res) {
  try {
    const db = await connectDB();
    const student = req.body;
    if (!student.name || !student.email) {
      return res.status(400).json({ message: "Name and Email are required" });
    }
    const result = await db.collection("student_details").insertOne(student);
    res.status(201).json({ message: "Student registered successfully", id: result.insertedId });
  } catch (err) {
    console.error("Error registering student:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
async function getAllStudents(req, res) {
  try {
    const db = await connectDB();
    const students = await db.collection("student_details")
      .find({}).toArray();
    res.json({
      total : students.length,
      students,
    });
  } catch (err) {
    console.error("Error fetching students:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
async function getStudentById(req, res) {
  try {
    const db = await connectDB();
    const studentId = req.params.id;
    res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
    res.set("Pragma", "no-cache");
    res.set("Expires", "0");
    console.log("Fetching student with ID:", studentId.toString());
    if (!ObjectId.isValid(studentId.toString())) {
      return res.status(400).json({ message: "Invalid student ID" });
    }
    const student = await db.collection("student_details").findOne({ _id: new ObjectId(studentId) });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    console.log("Fetched student:", student);
    return res.json(student);
  } catch (err) {
    console.error("Error fetching student:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}
async function updateStudent(req, res) {
  try {
    const db = await connectDB();
    const { id } = req.params;
    const updatedData = req.body;
    const result = await db.collection("student_details").updateOne(
      { _id: new ObjectId(id) },
      { $set: updatedData }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student updated successfully" });
  } catch (err) {
    console.error("Error updating student:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
async function deleteStudent(req, res) {
  try {
    const db = await connectDB();
    const { id } = req.params;
    const result = await db.collection("student_details").deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error("Error deleting student:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
module.exports = {
  registerStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};