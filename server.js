const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Hello from express");
});
app.get("/about", (req, res) => {
  res.send("About us page");
});
app.get("/contact", function (req, res) {
  res.send("hello from contact page");
});
// app.get("/product/:id", (req, res) => {
//   console.log(req.params.id);
//   res.send(`your request product id is:${req.params.id}`);
// });

app.get("/product/search", (req, res) => {
  console.log(req.query);
  res.send("query string");
});

app.listen(PORT, () => {
  console.log(`server is running on: http://localhost:${PORT}`);
});
