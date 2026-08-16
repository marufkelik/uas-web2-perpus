const express = require("express");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

const {
  register,
  login,
  profile
} = require("../controllers/authController");

router.post("/register", register);

router.post("/login", login);

router.get("/me", protect, profile);

module.exports = router;