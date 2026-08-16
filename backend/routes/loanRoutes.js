const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createLoan,
  getLoans,
  returnBook
} = require("../controllers/loanController");


router.get("/", protect, getLoans);

router.post("/", protect, createLoan);

router.put("/:id/return", protect, returnBook);

module.exports = router;