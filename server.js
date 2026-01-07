const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const app = express();
const PORT = 3000;

// buildIn middleware
app.use(express.json());
app.use(express.static("public"));

// third-party middleware
app.use(morgan("dev"));
app.use(cors());

// custom middleware
app.use((req, res, next) => {
  console.log(`[custom${req.method}, ${req.originalUrl}]`);
  next();
});

// application-level middleware
app.get(
  "/about",
  (req, res, next) => {
    console.log("Hello from middleware");
    next();
  },
  (req, res) => {
    res.send("Hello from Express server!");
  }
);

const users = [
  { id: 1, username: "alice", role: "user" },
  { id: 1, username: "bobi", role: "admin" },
];

const adminAuthMiddleware = (req, res, next) => {
  const user = users[0];
  if (user.role !== "admin") {
    return res.status(403).json({ message: "access denied, admins only" });
  }
  next();
};
app.get("/admin", adminAuthMiddleware, (req, res) => {
  res.send("Admin page");
});

app.get("/", (req, res) => {
  throw new Error("Something went wrong");
});

// error handling middleware
app.use((err, req, res, next) => {
  res.json({ message: "Error happened" });
});

app.listen(PORT, () => {
  console.log(`server is running on: http://localhost:${PORT}`);
});
