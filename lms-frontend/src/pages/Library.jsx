import { useEffect, useState } from "react";
import API from "../services/api";

export default function Library() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    title: "", author: "", category: "", publishedYear: "", availableCopies: ""
  });

  const loadBooks = async () => {
    const res = await API.get("/books");
    setBooks(res.data);
  };

  useEffect(() => { loadBooks(); }, []);

  const addBook = async () => {
    await API.post("/books", form);
    setForm({ title:"", author:"", category:"", publishedYear:"", availableCopies:"" });
    loadBooks();
  };

  const deleteBook = async (id) => {
    await API.delete(`/books/${id}`);
    loadBooks();
  };

  return (
    <>
      <h1>Library</h1>

      <input placeholder="Title" onChange={e => setForm({...form, title:e.target.value})}/>
      <input placeholder="Author" onChange={e => setForm({...form, author:e.target.value})}/>
      <input placeholder="Category" onChange={e => setForm({...form, category:e.target.value})}/>
      <input placeholder="Year" onChange={e => setForm({...form, publishedYear:e.target.value})}/>
      <input placeholder="Copies" onChange={e => setForm({...form, availableCopies:e.target.value})}/>
      <button onClick={addBook}>Add Book</button>

      <ul>
        {books.map(b => (
          <li key={b._id}>
            {b.title} ({b.availableCopies})
            <button onClick={() => deleteBook(b._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}
