const Book = require("../models/Book");
const { validationResult } = require("express-validator");

// ADD BOOK
exports.addBook = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const book = await Book.create(req.body);
  res.json(book);
};

// GET ALL BOOKS
exports.getBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

// GET BOOK BY ID
exports.getBookById = async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.json(book);
};

// UPDATE BOOK
exports.updateBook = async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(book);
};

// DELETE BOOK
exports.deleteBook = async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book Deleted Successfully" });
};
