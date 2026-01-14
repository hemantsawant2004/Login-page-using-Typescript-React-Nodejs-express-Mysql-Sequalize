import { Router } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User";

const router = Router();

/* REGISTER */
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    console.log("REGISTER BODY:", req.body);

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // check existing user
    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      return res.status(409).json({ message: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      username,
      email,
      password: hashedPassword
    });

    res.status(201).json({ message: "User registered successfully" });

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


/* LOGIN */
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: "Username and password required" });

    const user = await User.findOne({ where: { username } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid password" });

    res.json({
      message: "Login successful",
      user: { id: user.id, username: user.username, email: user.email }
    });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

/* UPDATE EMAIL */
router.put("/update-email/:id", async (req, res) => {
  const { email } = req.body;
  await User.update({ email }, { where: { id: req.params.id } });
  res.json({ message: "Email updated" });
});

/* UPDATE PASSWORD */
router.put("/update-password/:id", async (req, res) => {
  const { password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  await User.update(
    { password: hashed },
    { where: { id: req.params.id } }
  );

  res.json({ message: "Password updated" });
});

export default router;
