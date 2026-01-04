const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");
const bookRoutes = require("./routes/bookRoutes"); // 👈 NEW

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/libraryDB") // 👈 change DB name
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Routes
app.use("/api/students", studentRoutes);
app.use("/api/books", bookRoutes); // 👈 NEW
app.use("/api/enroll", require("./routes/enrollRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));


app.get("/", (req, res) => {
  res.send("Express API is running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
