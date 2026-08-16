const mongoose = require("mongoose");
//BIkin Buku
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  author: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  stock: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("Book", bookSchema);