const express = require("express");
const path = require("path");

const authRoutes = require("./routes/auth");
const postRoutes = require("./routes/post");

const app = express();

// ===== Middleware =====
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== View Engine =====
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ===== Static Folders =====
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ===== Routes =====
app.use("/", authRoutes);
app.use("/", postRoutes);

// ===== Port Setup =====
const PORT = 3000;

// ===== Server Start =====
app.listen(PORT, () => {
    console.log("========================================");
    console.log("🚀 Mini Instagram Server Running!");
    console.log(`👉 Home:    http://localhost:${PORT}`);
    console.log(`👉 Signup:  http://localhost:${PORT}/signup`);
    console.log(`👉 Login:   http://localhost:${PORT}/login`);
    console.log("========================================");
});