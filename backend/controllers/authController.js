const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//Resgistrasiii
exports.register = async (req, res) => {
  try {

    const { name, email, password } = req.body;

    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(400).json({
        message: "Email sudah digunakan, COba yang lain"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "Pendaftaran berhasil",
      user
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
``
//LOgin
exports.login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User tidak ditemukan :("
      });
    }

    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {
      return res.status(400).json({
        message: "Password salah :("
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login berhasil yey",
      token
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

exports.profile = async (req, res) => {

  res.json({
    message: "Akses berhasil",
    user: req.user
  });

};