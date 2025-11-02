import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Simple route to receive login data
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  console.log("Received username:", username);
  console.log("Received password:", password);

  // Send back a simple response
  res.json({ message: "Data received successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});