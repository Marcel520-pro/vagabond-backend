const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");
const User = require("../models/User");
const { generateToken } = require("../utils/jwt");

async function register(req, res, next) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: "name, email et password sont requis" });
    if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ error: "Cet email est déjà utilisé" });
    const user = await User.create({ _id: `usr-${uuidv4().slice(0, 8)}`, name, email, password: await bcrypt.hash(password, 10), role: role === "seller" ? "seller" : "buyer" });
    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) { next(error); }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "email et password sont requis" });
    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ error: "Identifiants invalides" });
    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) { next(error); }
}

module.exports = { register, login };
