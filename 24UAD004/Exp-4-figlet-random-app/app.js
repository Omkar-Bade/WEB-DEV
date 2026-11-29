// app.js
const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());
// In-memory data store
let books = [
{ id: 1, title: 'The Alchemist', author: 'Paulo Coelho' },
{ id: 2, title: 'Clean Code', author: 'Robert C. Martin' }
];
// READ - all books
app.get('/api/books', (req, res) => {
res.json(books);
});
// READ - single book
app.get('/api/books/:id', (req, res) => {
const book = books.find(b => b.id === parseInt(req.params.id));
if (!book) return res.status(404).json({ message: 'Book not found' });
res.json(book);
});
// CREATE
app.post('/api/books', (req, res) => {
const newBook = {
id: books.length ? books[books.length - 1].id + 1 : 1,
title: req.body.title,
author: req.body.author
};
books.push(newBook);
res.status(201).json(newBook);
});
// UPDATE
app.put('/api/books/:id', (req, res) => {
const book = books.find(b => b.id === parseInt(req.params.id));
if (!book) return res.status(404).json({ message: 'Book not found' });
book.title = req.body.title ?? book.title;
book.author = req.body.author ?? book.author;
res.json(book);
});
// DELETE
app.delete('/api/books/:id', (req, res) => {
const index = books.findIndex(b => b.id === parseInt(req.params.id));
if (index === -1) return res.status(404).json({ message: 'Book not found' });
const deleted = books.splice(index, 1);
res.json(deleted[0]);
});
app.listen(PORT, () => {
console.log(`Server running at http://localhost:${PORT}`);
});