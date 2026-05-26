const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");

if (process.env.NODE_ENV !== "PRODUCTION") {
  require("dotenv").config({ path: "config/config.env" });
}

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);
app.use(express.json({ limit: "50mb" }));
app.use(
  express.urlencoded({ extended: true, parameterLimit: 500000, limit: "50mb" }),
);
app.use(cookieParser());

//Rotes Imports

const authRoutes = require("./routes/authRoutes");
app.use("/api/v1/auth", authRoutes);

const courseRoutes = require("./routes/courseRoutes");
app.use("/api/v1/course", courseRoutes);

const teacherRoutes = require("./routes/teacherRoutes");
app.use("/api/v1/teacher", teacherRoutes);

const studentRoutes = require("./routes/studentRoutes");
app.use("/api/v1/student", studentRoutes);

module.exports = app;
