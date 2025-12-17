import { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";

function App() {
  const [books, setBooks] = useState([]);
  const [bookName, setBookName] = useState("");
  const [authorName, setAuthorName] = useState("");

  const [editId, setEditId] = useState(null);
  const [editBookName, setEditBookName] = useState("");

  const navigate = useNavigate();


  const fetchBooks = async () => {
    const res = await fetch("http://localhost:8000/read");
    const data = await res.json();
    setBooks(data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  
  const addBook = async () => {
    await fetch("http://localhost:8000/insert", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookName, authorName }),
    });

    setBookName("");
    setAuthorName("");
    fetchBooks();
    navigate("/books"); 
  };

  
  const deleteBook = async (id) => {
    await fetch(`http://localhost:8000/delete/${id}`, {
      method: "DELETE",
    });
    fetchBooks();
  };

  
  const startEdit = (book) => {
    setEditId(book.id);
    setEditBookName(book.bookName);
  };

  
  const updateBook = async () => {
    await fetch("http://localhost:8000/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editId,
        newBookName: editBookName,
      }),
    });

    setEditId(null);
    setEditBookName("");
    fetchBooks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Book Management</h2>

      
      <nav>
        <Link to="/">Add Book</Link> |{" "}
        <Link to="/books">Book List</Link>
      </nav>

      <hr />

      <Routes>
        
        <Route
          path="/"
          element={
            <>
              <h3>Add Book</h3>

              <input
                placeholder="Book Name"
                value={bookName}
                onChange={(e) => setBookName(e.target.value)}
              />
              <br /><br />

              <input
                placeholder="Author Name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
              />
              <br /><br />

              <button onClick={addBook}>Add Book</button>
            </>
          }
        />

       
        <Route
          path="/books"
          element={
            <>
              <h3>Book List</h3>
              <ul>
                {books.map((book) => (
                  <li key={book.id}>
                    {editId === book.id ? (
                      <>
                        <input
                          value={editBookName}
                          onChange={(e) => setEditBookName(e.target.value)}
                        />
                        <button onClick={updateBook}>Update</button>
                        <button onClick={() => setEditId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        {book.bookName} - {book.authorName}
                        <button
                          style={{ marginLeft: "10px" }}
                          onClick={() => startEdit(book)}
                        >
                          Edit
                        </button>
                        <button
                          style={{ marginLeft: "5px" }}
                          onClick={() => deleteBook(book.id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
