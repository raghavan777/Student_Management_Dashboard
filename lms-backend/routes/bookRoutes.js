const express = require("express");
const Book = require("../models/Book");

const router = express.Router();


// 1️⃣ CREATE – Add a book
router.post("/", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: "Invalid book data" });
  }
});


// 2️⃣ READ – All books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});


// 2️⃣ READ – Books by category
router.get("/category/:category", async (req, res) => {
  const books = await Book.find({ category: req.params.category });

  if (books.length === 0) {
    return res.status(404).json({ error: "No books found in this category" });
  }

  res.json(books);
});


// 2️⃣ READ – Books published after 2015
router.get("/after/2015", async (req, res) => {
  const books = await Book.find({ publishedYear: { $gt: 2015 } });
  res.json(books);
});


// 3️⃣ UPDATE – Increase / Decrease copies
router.put("/copies/:id", async (req, res) => {
  const { change } = req.body; // +1 or -1

  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });

  if (book.availableCopies + change < 0) {
    return res.status(400).json({ error: "Negative stock not allowed" });
  }

  book.availableCopies += change;
  await book.save();

  res.json(book);
});


// 3️⃣ UPDATE – Change category
router.put("/category/:id", async (req, res) => {
  const { category } = req.body;

  if (!category) {
    return res.status(400).json({ error: "Invalid category update" });
  }

  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { category },
    { new: true }
  );

  if (!book) return res.status(404).json({ error: "Book not found" });

  res.json(book);
});


// 4️⃣ DELETE – Remove book (no condition)
router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete book" });
  }
});


module.exports = router;
