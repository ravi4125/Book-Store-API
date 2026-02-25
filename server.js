const express = require("express");
const connectDB = require("./config/db");
const app = express();
connectDB();

// body parsers
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// routes
const bookRoutes = require("./routes/bookRoutes");
app.use("/api/books", bookRoutes);
// app.use("/api/books", require("./routes/bookRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
