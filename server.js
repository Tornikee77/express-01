const express = require("express");
// const morgan = require("morgan");
// const cors = require("cors");

const app = express();
const PORT = 3000;

let books = [
  { id: 1, title: "node js masterclass", author: "smith", year: "2000" },
  { id: 2, title: "express masterclass", author: "Bobi", year: "2001" },
];
app.use(express.json());
app.get("/books", (req, res) => {
  res.send(books);
});

app.post("/books", (req, res) => {
  console.log(req.body);
  books.push(req.body);
  return res
    .status(201)
    .json({ message: "Book added sucessfully", data: req.body });
});

app.listen(PORT, () => {
  console.log(`server is running on: http://localhost:${PORT}`);
});
