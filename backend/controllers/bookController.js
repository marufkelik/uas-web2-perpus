const Book = require("../models/Book");

exports.createBook = async (req, res) => {

  try {

    const book = await Book.create(req.body);

    res.status(201).json(book);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

exports.getBooks = async (req, res) => {

  try {

    const books = await Book.find();

    res.json(books);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

exports.updateBook = async (req, res) => {

  try {

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(book);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

exports.deleteBook = async (req, res) => {

  try {

    await Book.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Buku berhasil dihapus"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};