const bcrypt = require("bcryptjs");
const pool = require("../db");

/**
 * Registro de usuario
 * Espera: { email, password }
 * - Valida campos
 * - Verifica que el email no exista
 * - Cifra la contraseña y almacena
 */
async function register(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "Email y password son obligatorios" });
    }

    // Verificar si ya existe
    const [rows] = await pool.query("SELECT id FROM users WHERE email = ?", [
      email,
    ]);
    if (rows.length > 0) {
      return res.status(409).json({ error: "El email ya está registrado" });
    }

    // Cifrar contraseña
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    // Insertar nuevo usuario
    await pool.query("INSERT INTO users (email, password_hash) VALUES (?, ?)", [
      email,
      hashed,
    ]);

    return res.status(201).json({ message: "Usuario creado" });
  } catch (err) {
    console.error("Error en register:", err);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}

/**
 * Inicio de sesión
 * Espera: { email, password }
 * - Valida campos
 * - Busca usuario y compara contraseña
 * - Devuelve un mensaje de autenticación satisfactoria o error
 */
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "Email y password son obligatorios" });
    }

    const [rows] = await pool.query(
      "SELECT id, password_hash FROM users WHERE email = ?",
      [email]
    );
    if (rows.length === 0) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    return res.status(200).json({ message: "Autenticación satisfactoria" });
  } catch (err) {
    console.error("Error en login:", err);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}

module.exports = { register, login };
