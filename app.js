const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const compression = require("compression");

const authRoutes = require("./routes/auth");
const departmentRouter = require("./routes/department");
const employeeRouter = require("./routes/employee");
const SalaryRouter = require("./routes/salary");
const LeaveRouter = require("./routes/leave");

const connectDB = require("./db/db");

dotenv.config({ path: "./config.env" });

const app = express();

/* =======================
   GLOBAL MIDDLEWARE
======================= */

// ✅ CORS MUST come before routes
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// ✅ Body parser
app.use(express.json());

/* =======================
   DATABASE
======================= */
connectDB();

/* =======================
   ROUTES
======================= */

// Debug middleware (optional)
app.use("/api/department", (req, res, next) => {
  console.log("Department route hit:", req.method);
  next();
});

app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

app.use(express.static("public/uploads"));
app.use("/api/auth", authRoutes);
app.use("/api/department", departmentRouter);
app.use("/api/employee", employeeRouter);
app.use("/api/salary", SalaryRouter);
app.use("/api/leave", LeaveRouter);

/* =======================
   TEST ROUTE
======================= */
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello, World from server side!",
    app: "backend",
  });
});

app.use(compression());
/* =======================
   SERVER
======================= */
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}...`);
});

module.exports = app;
