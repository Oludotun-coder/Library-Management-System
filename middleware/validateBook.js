const validateBook = (req, res, next) => {
  const { title, isbn, authors } = req.body;

  // CHECK TITLE
  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Book title is required",
    });
  }

  // CHECK ISBN
  if (!isbn || isbn.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "ISBN is required",
    });
  }

  // CHECK AUTHORS
  if (!authors || !Array.isArray(authors) || authors.length === 0) {
    return res.status(400).json({
      success: false,
      message: "At least one author is required",
    });
  }

  next();
};

module.exports = validateBook;