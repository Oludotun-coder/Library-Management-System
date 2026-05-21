const Book = require("../models/book");


// CREATE BOOK
const createBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);

    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET ALL BOOKS WITH PAGINATION & SEARCH
const getBooks = async (req, res) => {
  try {
    // PAGINATION
    const page = Number(req.query.page) || 1;

    const limit = Number(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    // SEARCH
    const search = req.query.search || "";

    const query = {
      title: {
        $regex: search,
        $options: "i",
      },
    };

    // FETCH BOOKS
    const books = await Book.find(query)
      .populate("authors")
      .skip(skip)
      .limit(limit);

    // TOTAL BOOK COUNT
    const totalBooks = await Book.countDocuments(query);

    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(totalBooks / limit),
      totalBooks,
      count: books.length,
      data: books,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET SINGLE BOOK
const getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy");

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE BOOK
const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// DELETE BOOK
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// BORROW BOOK
const borrowBook = async (req, res) => {
  try {
    const { studentId, attendantId, returnDate } = req.body;

    const book = await Book.findById(req.params.id);

    // CHECK IF BOOK EXISTS
    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // CHECK IF BOOK IS AVAILABLE
    if (book.status === "OUT") {
      return res.status(400).json({
        success: false,
        message: "Book is already borrowed",
      });
    }

    // UPDATE BOOK
    book.status = "OUT";

    book.borrowedBy = studentId;

    book.issuedBy = attendantId;

    book.returnDate = returnDate;

    await book.save();

    res.status(200).json({
      success: true,
      message: "Book borrowed successfully",
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// RETURN BOOK
const returnBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    // CHECK IF BOOK EXISTS
    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // CHECK IF BOOK IS BORROWED
    if (book.status === "IN") {
      return res.status(400).json({
        success: false,
        message: "Book is already available in library",
      });
    }

    // RESET BOOK DETAILS
    book.status = "IN";

    book.borrowedBy = null;

    book.issuedBy = null;

    book.returnDate = null;

    await book.save();

    res.status(200).json({
      success: true,
      message: "Book returned successfully",
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET OVERDUE BOOKS
const getOverdueBooks = async (req, res) => {
  try {
    const currentDate = new Date();

    const overdueBooks = await Book.find({
      status: "OUT",
      returnDate: { $lt: currentDate },
    })
      .populate("authors")
      .populate("borrowedBy")
      .populate("issuedBy");

    res.status(200).json({
      success: true,
      count: overdueBooks.length,
      data: overdueBooks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  createBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook,
  borrowBook,
  returnBook,
  getOverdueBooks,
};