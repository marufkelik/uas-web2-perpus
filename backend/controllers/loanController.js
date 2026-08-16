const Loan = require("../models/Loan");

exports.createLoan = async (req, res) => {

  try {

    const loan = await Loan.create(req.body);

    res.status(201).json(loan);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

exports.getLoans = async (req, res) => {

  try {

    const loans = await Loan.find()
      .populate("bookId");

    res.json(loans);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

exports.returnBook = async (req, res) => {

  try {

    const loan = await Loan.findByIdAndUpdate(
      req.params.id,
      {
        status: "Dikembalikan"
      },
      {
        new: true
      }
    );

    res.json(loan);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};