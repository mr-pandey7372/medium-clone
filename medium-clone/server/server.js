import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.get("/", (req, res) => {
  res.send("API is working! 🚀");
});

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/medium-clone")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
