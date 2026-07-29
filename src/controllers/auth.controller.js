const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");
const users = require("../data/users.data");
const { generateToken } = require("../utils/jwt");

async function register(req, res) {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: "name, email et password sont requis" });
  }

  const existing = users.find((u) => u.email === email);
  if (existing) {
    return res.status(409).json({ error: "Cet email est déjà utilisé" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: `usr-${uuidv4().slice(0, 8)}`,
    name,
    email,
    password: hashedPassword,
    role: role === "seller" ? "seller" : "buyer",
  };

  users.push(newUser);

  const token = generateToken({ id: newUser.id, email: newUser.email, role: newUser.role });

  res.status(201).json({
    token,
    user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
  });
}

async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "email et password sont requis" });
  }

  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(401).json({ error: "Identifiants invalides" });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.status(401).json({ error: "Identifiants invalides" });
  }

  const token = generateToken({ id: user.id, email: user.email, role: user.role });

  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
}

module.exports = { register, login };
