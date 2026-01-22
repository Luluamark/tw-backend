const cors = require("cors");
const express = require("express");
const compression = require("compression");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: "./config.env" });

const connectDB = require("./db/db");

const authRoutes = require("./routes/auth");
const departmentRouter = require("./routes/department");
const employeeRouter = require("./routes/employee");
const SalaryRouter = require("./routes/salary");
const LeaveRouter = require("./routes/leave");

const app = express();

/* ===== MIDDLEWARE ===== */
app.use(
  cors({
    origin: ["http://localhost:5173", "https://hris-frontend-lime.vercel.app"],
    credentials: true,
  }),
);

app.use(express.json());
app.use(compression());

/* ===== DB ===== */
connectDB();

/* ===== STATIC ===== */
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

/* ===== ROUTES ===== */
app.use("/api/auth", authRoutes);
app.use("/api/department", departmentRouter);
app.use("/api/employee", employeeRouter);
app.use("/api/salary", SalaryRouter);
app.use("/api/leave", LeaveRouter);

module.exports = app;

// const cors = require("cors");
// const express = require("express");
// const compression = require("compression");
// const dotenv = require("dotenv");
// const path = require("path");

// const authRoutes = require("./routes/auth");
// const departmentRouter = require("./routes/department");
// const employeeRouter = require("./routes/employee");
// const SalaryRouter = require("./routes/salary");
// const LeaveRouter = require("./routes/leave");

// const connectDB = require("./db/db");

// dotenv.config({ path: "./config.env" });

// const app = express();

// /* =======================
//    GLOBAL MIDDLEWARE
// ======================= */

// // ✅ CORS MUST come before routes
// // app.use(
// //   cors({
// //     origin: "https://hris-frontend-lime.vercel.app/login",
// //     credentials: true,
// //   }),
// // );

// const allowedOrigins = [
//   "http://localhost:5173",
//   "https://hris-frontend-lime.vercel.app",
// ];

// app.use(
//   cors({
//     origin: allowedOrigins,
//     credentials: true,
//   }),
// );

// // ✅ Body parser
// app.use(express.json());

// /* =======================
//    DATABASE
// ======================= */
// connectDB();

// /* =======================
//    ROUTES
// ======================= */

// // Debug middleware (optional)
// app.use("/api/department", (req, res, next) => {
//   console.log("Department route hit:", req.method);
//   next();
// });

// app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// app.use(express.static("public/uploads"));
// app.use("/api/auth", authRoutes);
// app.use("/api/department", departmentRouter);
// app.use("/api/employee", employeeRouter);
// app.use("/api/salary", SalaryRouter);
// app.use("/api/leave", LeaveRouter);

// /* =======================
//    TEST ROUTE
// ======================= */
// // app.get("/", (req, res) => {
// //   res.status(200).json({
// //     message: "Hello, World from server side!",
// //     app: "backend",
// //   });
// // });

// app.use(compression());
// /* =======================
//    SERVER
// ======================= */
// // const port = process.env.PORT || 3000;
// // app.listen(port, () => {
// //   console.log(`Server is running on port ${port}...`);
// // });

// module.exports = app;
