require("dotenv").config();
const path = require("path");
const express = require("express");
const app = express();

const authRoutes = require("./routes/auth.routes");

// Middleware para parsear JSON
app.use(express.json());

// Servir archivos estáticos desde /public (HTML, CSS, JS simples)
app.use(express.static(path.join(__dirname, "..", "public")));

// Rutas de la API (prefijo)
app.use("/api/auth", authRoutes);

// Ruta raíz: entrega el login (index.html por defecto)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});

// Ruta para el registro (register.html)
app.get("/register.html", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "register.html"));
});

// Ruta de verificación rápida
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Puerto desde .env o 3000 por defecto
const PORT = process.env.PORT || 3000;

// Arranque del servidor
app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
