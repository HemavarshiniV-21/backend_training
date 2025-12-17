const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 8000;

app.use(cors());
app.use(express.json());


let books = [
    { id: 1, bookName: "Atomic Habits", authorName: "James Clear" },
    { id: 2, bookName: "Rich Dad Poor Dad", authorName: "Robert Kiyosaki" }
];


app.get('/', (req, res) => {
    res.send("Book Management System");
});


app.post('/insert', (req, res) => {
    const { bookName, authorName } = req.body;

    const newBook = {
        id: books.length + 1,
        bookName,
        authorName
    };

    books.push(newBook);
    res.status(201).json(newBook);
});



app.get('/read', (req, res) => {
    res.status(200).json(books);
});



app.put('/update', (req, res) => {
    const { id, newBookName } = req.body;
    const book = books.find(b => b.id === id);

    if (book) {
        book.bookName = newBookName;
        res.status(200).json(book);
    } else {
        res.status(404).send("Book not found");
    }
});



app.delete('/delete/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = books.findIndex(b => b.id === id);

    if (index !== -1) {
        books.splice(index, 1);
        res.status(200).send("Book deleted successfully");
    } else {
        res.status(404).send("Book not found");
    }
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
