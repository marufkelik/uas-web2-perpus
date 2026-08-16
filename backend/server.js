const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const loanRoutes = require("./routes/loanRoutes");
const dashboardRoutes =
require("./routes/dashboardRoutes");
const cors = require("cors");
``

dotenv.config();

connectDB();

const app = express();
app.use(cors());
``
// Middleware untuk membaca JSON
app.use(express.json());

// Route Auth
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/loans", loanRoutes);
app.use("/api/dashboard",dashboardRoutes);

app.get("/", (req, res) => {
  res.send("Backend Berjalan");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server aktif di port ${PORT}`);
});
