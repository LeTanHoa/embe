require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const imageRoutes = require("./src/routes/imageRoutes");
const cors = require("cors"); // Thêm dòng này


const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors()); // Thêm dòng này
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes

app.use("/api/images", imageRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
