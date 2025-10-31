const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = 3000; // you can change if needed

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/", userRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("User API is running 🚀");
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
