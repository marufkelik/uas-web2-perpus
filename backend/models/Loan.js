const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema({
  borrowerName: {
    type: String,
    required: true
  },

  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book",
    required: true
  },

  loanDate: {
    type: Date,
    default: Date.now
  },

  status: {
    type: String,
    default: "Dipinjam"
  }
});

module.exports = mongoose.model("Loan", loanSchema);