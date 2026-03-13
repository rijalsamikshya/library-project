const express = require('express');
const fs = require('fs');
const app = express();
app.use(express.json());

const DATA_FILE = 'books.json';

// Load books from file or create empty
let books = fs.existsSync(DATA_FILE) ? JSON.parse(fs.readFileSync(DATA_FILE)) : [];

app.get('/books', (req, res) => res.json(books));

app.post('/books', (req, res) => {
    let {id, title, author} = req.body;
    books.push({id, title, author, available:true});
    fs.writeFileSync(DATA_FILE, JSON.stringify(books, null, 2));
    res.json({message:"Book added"});
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));