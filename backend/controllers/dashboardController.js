const Book = require("../models/Book");
const Loan = require("../models/Loan");

exports.getSummary = async (req, res) => {

  try {

    const totalBooks = await Book.countDocuments();

    const totalLoans = await Loan.countDocuments();

    const borrowedBooks = await Loan.countDocuments({
      status: "Dipinjam"
    });

    const returnedBooks = await Loan.countDocuments({
      status: "Dikembalikan"
    });

    res.json({
      totalBooks,
      totalLoans,
      borrowedBooks,
      returnedBooks
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

exports.booksByCategory = async (req, res) => {

  try {

    const data = await Book.aggregate([
      {
        $group: {
          _id: "$category",
          total: {
            $sum: 1
          }
        }
      }
    ]);

    res.json(data);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};