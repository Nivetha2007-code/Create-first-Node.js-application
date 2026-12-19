const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data", "books.json");

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

const readBooks = () => JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
const saveBooks = (books) => fs.writeFileSync(DATA_FILE, JSON.stringify(books, null, 2));
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const page = (title, body) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} - BookShelf</title><link rel="stylesheet" href="/style.css"></head>
<body><nav><strong>BookShelf</strong><a href="/">Home</a><a href="/add">Add book</a><a href="/books">All books</a></nav>
<main>${body}</main></body></html>`;

// Checks done on the SERVER (browser checks can be skipped)
function validate({ title = "", author = "", year = "" }) {
  const errors = {};
  title = title.trim();
  author = author.trim();
  if (!title) errors.title = "Title is required.";
  else if (title.length > 80) errors.title = "Title must be 80 characters or less.";
  if (!author) errors.author = "Author is required.";
  else if (author.length > 50) errors.author = "Author must be 50 characters or less.";
  const y = Number(year);
  if (!year) errors.year = "Year is required.";
  else if (!Number.isInteger(y) || y < 1000 || y > new Date().getFullYear())
    errors.year = `Year must be a whole number between 1000 and ${new Date().getFullYear()}.`;
  return { errors, clean: { title, author, year: y } };
}

app.get("/", (req, res) => {
  const count = readBooks().length;
  res.send(page("Home", `<h1>Welcome to BookShelf</h1>
  <p>Keep a simple list of the books you have read.</p>
  <p class="big">${count} book${count === 1 ? "" : "s"} saved</p>
  <a class="btn" href="/add">Add a book</a> <a class="btn alt" href="/books">See all books</a>`));
});

const form = (v = {}, e = {}) => `<h1>Add a book</h1>
${Object.keys(e).length ? '<p class="alert" role="alert">Please fix the errors below.</p>' : ""}
<form method="POST" action="/add" novalidate>
  <label for="title">Title</label>
  <input id="title" name="title" value="${esc(v.title || "")}" class="${e.title ? "bad" : ""}">
  <div class="err">${e.title || ""}</div>
  <label for="author">Author</label>
  <input id="author" name="author" value="${esc(v.author || "")}" class="${e.author ? "bad" : ""}">
  <div class="err">${e.author || ""}</div>
  <label for="year">Year published</label>
  <input id="year" name="year" value="${esc(v.year || "")}" class="${e.year ? "bad" : ""}">
  <div class="err">${e.year || ""}</div>
  <button>Save book</button>
</form>`;

app.get("/add", (req, res) => res.send(page("Add book", form())));

app.post("/add", (req, res) => {
  const { errors, clean } = validate(req.body);
  if (Object.keys(errors).length) return res.status(400).send(page("Add book", form(req.body, errors)));
  const books = readBooks();
  books.push({ id: Date.now(), ...clean });
  saveBooks(books);
  res.redirect("/books?added=1");
});

app.get("/books", (req, res) => {
  const books = readBooks();
  const rows = books.map((b) => `<tr><td>${esc(b.title)}</td><td>${esc(b.author)}</td><td>${b.year}</td></tr>`).join("");
  res.send(page("All books", `<h1>All books</h1>
  ${req.query.added ? '<p class="ok" role="status">Book saved.</p>' : ""}
  ${books.length ? `<table><tr><th>Title</th><th>Author</th><th>Year</th></tr>${rows}</table>` : "<p>No books yet. Add your first one.</p>"}`));
});

app.use((req, res) => res.status(404).send(page("Not found", "<h1>Page not found</h1><a href='/'>Go home</a>")));

app.listen(PORT, () => console.log(`BookShelf running at http://localhost:${PORT}`));
