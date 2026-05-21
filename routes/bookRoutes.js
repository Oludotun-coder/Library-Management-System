const express = require("express");

const {
  createBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook,
  borrowBook,
  returnBook,
  getOverdueBooks,
} = require("../controller/bookController");

const router = express.Router();

const validateBook = require("../middleware/validateBook");

const protect = require("../middleware/authMiddleware");



router.post("/", protect, validateBook, createBook);

router.get("/", getBooks);

router.get("/overdue", getOverdueBooks);

router.get("/:id", getBook);

router.put("/:id", updateBook);

router.delete("/:id", deleteBook);

router.post("/:id/borrow", protect, borrowBook);

router.post("/:id/return", protect, returnBook);

module.exports = router;