const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const LibraryAttendant = require("../models/attendant");


// CREATE ATTENDANT
const createAttendant = async (req, res) => {
  try {
    const { name, staffId, password } = req.body;

const hashedPassword = await bcrypt.hash(password, 10);

const attendant = await LibraryAttendant.create({
  name,
  staffId,
  password: hashedPassword,
});

    res.status(201).json({
      success: true,
      message: "Attendant created successfully",
      data: attendant,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET ALL ATTENDANTS
const getAttendants = async (req, res) => {
  try {
    const attendants = await LibraryAttendant.find();

    res.status(200).json({
      success: true,
      count: attendants.length,
      data: attendants,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET SINGLE ATTENDANT
const getAttendant = async (req, res) => {
  try {
    const attendant = await LibraryAttendant.findById(req.params.id);

    if (!attendant) {
      return res.status(404).json({
        success: false,
        message: "Attendant not found",
      });
    }

    res.status(200).json({
      success: true,
      data: attendant,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE ATTENDANT
const updateAttendant = async (req, res) => {
  try {
    const attendant = await LibraryAttendant.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!attendant) {
      return res.status(404).json({
        success: false,
        message: "Attendant not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Attendant updated successfully",
      data: attendant,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// DELETE ATTENDANT
const deleteAttendant = async (req, res) => {
  try {
    const attendant = await LibraryAttendant.findByIdAndDelete(
      req.params.id
    );

    if (!attendant) {
      return res.status(404).json({
        success: false,
        message: "Attendant not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Attendant deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// LOGIN ATTENDANT
const loginAttendant = async (req, res) => {
  try {
    const { staffId, password } = req.body;

    // CHECK IF ATTENDANT EXISTS
    const attendant = await LibraryAttendant.findOne({
      staffId,
    });

    if (!attendant) {
      return res.status(404).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // COMPARE PASSWORDS
    const isMatch = await bcrypt.compare(
      password,
      attendant.password
    );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // GENERATE TOKEN
    const token = jwt.sign(
      {
        id: attendant._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  createAttendant,
  getAttendants,
  getAttendant,
  updateAttendant,
  deleteAttendant,
  loginAttendant,
};