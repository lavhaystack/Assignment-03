import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors()); 
app.use(express.json());
app.use(express.static("public"));

const users = [];

app.post("/signup", (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  const exists = users.find(user => user.email === email);
  if (exists) return res.json({ success: false, message: "User already exists" });

  users.push({ firstName, lastName, email, password });
  res.json({ success: true, message: "Signup successful! Logged in successfully" });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);

  if (!user) return res.json({ success: false, message: "User not found" });
  if (user.password !== password) return res.json({ success: false, message: "Incorrect password" });

  res.json({ success: true, message: "Login successful" });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
