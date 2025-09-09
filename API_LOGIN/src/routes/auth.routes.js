const { Router } = require("express");
const router = Router();
const { register, login } = require("../controllers/auth.controller");

// POST /api/auth/register → Registro de usuario
router.post("/register", register);

// POST /api/auth/login → Inicio de sesión
router.post("/login", login);

module.exports = router;
