import { useEffect, useState } from "react";
import API from "../services/api";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    publishedYear: "",
    availableCopies: "",
  });

  // 🔁 READ BOOKS
  const loadBooks = async () => {
    try {
      setLoading(true);
      let res;

      if (filter === "AI") {
        res = await API.get("/books/category/AI");
      } else if (filter === "AFTER_2015") {
        res = await API.get("/books/after/2015");
      } else {
        res = await API.get("/books");
      }

      setBooks(res.data || []);
    } catch (err) {
      console.error("Failed to load books");
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, [filter]);

  // ➕ CREATE BOOK
  const addBook = async () => {
    if (Object.values(form).some((v) => !v)) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/books", {
        ...form,
        publishedYear: Number(form.publishedYear),
        availableCopies: Number(form.availableCopies),
      });

      setForm({
        title: "",
        author: "",
        category: "",
        publishedYear: "",
        availableCopies: "",
      });

      loadBooks();
    } catch (err) {
      alert("Failed to add book");
    }
  };

  // ❌ DELETE BOOK (FIXED)
  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;

    try {
      await API.delete(`/books/${id}`);

      // ✅ IMMEDIATE UI UPDATE
      setBooks((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      alert(
        err.response?.data?.error ||
          "Book cannot be deleted unless copies are 0"
      );
    }
  };

  return (
    <div className="books-page">
      {/* HEADER */}
      <div className="books-header">
        <div>
          <h1>Library Books</h1>
          <p className="books-subtitle">
            Manage books, categories, and availability
          </p>
        </div>
      </div>

      {/* CREATE BOOK */}
      <div className="book-form-card">
        <h3>Add New Book</h3>

        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="Author"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <input
          type="number"
          placeholder="Published Year"
          value={form.publishedYear}
          onChange={(e) =>
            setForm({ ...form, publishedYear: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Available Copies"
          value={form.availableCopies}
          onChange={(e) =>
            setForm({ ...form, availableCopies: e.target.value })
          }
        />
        <button onClick={addBook}>Add Book</button>
      </div>

      {/* FILTER TABS */}
      <div className="filter-tabs">
        <button
          className={filter === "ALL" ? "active" : ""}
          onClick={() => setFilter("ALL")}
        >
          All
        </button>
        <button
          className={filter === "AI" ? "active" : ""}
          onClick={() => setFilter("AI")}
        >
          AI
        </button>
        <button
          className={filter === "AFTER_2015" ? "active" : ""}
          onClick={() => setFilter("AFTER_2015")}
        >
          After 2015
        </button>
      </div>

      {/* BOOKS TABLE */}
      {loading ? (
        <p>Loading books...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Year</th>
              <th>Copies</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {books.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state">
                  No books available
                </td>
              </tr>
            ) : (
              books.map((b) => (
                <tr key={b._id}>
                  <td>{b.title}</td>
                  <td>{b.author}</td>
                  <td>{b.category}</td>
                  <td>{b.publishedYear}</td>
                  <td>{b.availableCopies}</td>
                  <td>
                    <button
                      className="delete"
                      onClick={() => deleteBook(b._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
