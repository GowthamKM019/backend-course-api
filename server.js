// server.js
const express = require("express");
const app = express();

const { courses } = require("./data");
const auth = require("./middleware/auth");

app.use(express.json());
app.use(auth);

/* =========================
   POST /courses
   Create a new course
========================= */
app.post("/courses", (req, res) => {
  const { id, title, lessons } = req.body;

  if (!id || !title || !Array.isArray(lessons)) {
    return res.status(400).json({ message: "Invalid input data" });
  }

  const exists = courses.find(course => course.id === id);
  if (exists) {
    return res.status(400).json({ message: "Course already exists" });
  }

  const newCourse = {
    id,
    title,
    lessons,
    progress: {}
  };

  courses.push(newCourse);
  res.status(201).json(newCourse);
});

/* =========================
   GET /courses/:id
   Get course details
========================= */
app.get("/courses/:id", (req, res) => {
  const course = courses.find(c => c.id === req.params.id);

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  res.json(course);
});

/* =========================
   POST /courses/:id/progress
   Update user progress
========================= */
app.post("/courses/:id/progress", (req, res) => {
  const { userId, lessonId, score } = req.body;

  if (!userId || !lessonId || typeof score !== "number") {
    return res.status(400).json({ message: "Invalid progress data" });
  }

  const course = courses.find(c => c.id === req.params.id);
  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  if (!course.progress[userId]) {
    course.progress[userId] = {
      completedLessons: [],
      scores: {}
    };
  }

  if (!course.progress[userId].completedLessons.includes(lessonId)) {
    course.progress[userId].completedLessons.push(lessonId);
  }

  course.progress[userId].scores[lessonId] = score;

  res.json({
    message: "Progress updated successfully",
    progress: course.progress[userId]
  });
});

/* =========================
   GET /courses/:id/progress/:userId
   Get user progress report
========================= */
app.get("/courses/:id/progress/:userId", (req, res) => {
  const { id, userId } = req.params;

  const course = courses.find(c => c.id === id);
  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  const progress = course.progress[userId];
  if (!progress) {
    return res.status(404).json({ message: "No progress found for this user" });
  }

  res.json({
    courseId: id,
    userId,
    completedLessons: progress.completedLessons,
    scores: progress.scores
  });
});

/* =========================
   START SERVER
========================= */
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
