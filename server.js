const express = require("express");
const app = express();

app.set("view engine", "ejs");
const courses = ["Nodejs", "MongoDB", "React", "Express"];

app.get("/", (req, res) => {
  res.render("index", { courses: courses });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
