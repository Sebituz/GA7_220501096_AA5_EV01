# API REST - Registro e Inicio de Sesión (SENA GA7-220501096-AA5-EV01)

Proyecto mínimo con **Node.js + Express** y **MySQL** para exponer dos servicios web:

- `POST /api/auth/register` → Registro de usuario (email y contraseña).
- `POST /api/auth/login` → Inicio de sesión. Si las credenciales son correctas, devuelve un mensaje de autenticación satisfactoria; en caso contrario, devuelve error.

La API está comentada en el código y pensada para ser lo más simple posible (sin frontend).

---

## 1) Requisitos

- Node.js 18+
- MySQL 8+ (o MariaDB compatible)
- Postman/cURL para pruebas (opcional)
- Git (para versionamiento)

---

## 2) Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar variables de entorno
cp .env.example .env
# Editar .env con sus credenciales de MySQL

# 3. Crear la base y tabla
# Importe el script SQL

# 4. Ejecutar
npm run dev   # con recarga automática (nodemon)
# ó
npm start     # sin nodemon
```

---

## 3) Endpoints

### Registro

`POST /api/auth/register`

```json
{
  "email": "sebascaceres@egmail.com",
  "password": "123456"
}
```

**Respuestas:**

- `201 Created` → `{ "message": "Usuario creado" }`
- `400 Bad Request` → `{ "error": "Email y password son obligatorios" }`
- `409 Conflict` → `{ "error": "El email ya está registrado" }`
- `500` → error interno

### Login

`POST /api/auth/login`

```json
{
  "email": "sebascaceres@egmail.com",
  "password": "123456"
}
```

**Respuestas:**

- `200 OK` → `{ "message": "Autenticación satisfactoria" }`
- `401 Unauthorized` → `{ "error": "Credenciales inválidas" }`
- `400 Bad Request` → `{ "error": "Email y password son obligatorios" }`

---

## 4) Pruebas rápidas con cURL

```bash
# Registro
curl -X POST http://localhost:3000/api/auth/register   -H "Content-Type: application/json"   -d '{"email":"user@example.com","password":"123456"}'

# Login correcto
curl -X POST http://localhost:3000/api/auth/login   -H "Content-Type: application/json"   -d '{"email":"user@example.com","password":"123456"}'

# Login incorrecto
curl -X POST http://localhost:3000/api/auth/login   -H "Content-Type: application/json"   -d '{"email":"user@example.com","password":"mala"}'
```

---

## 5) Versionamiento (Git)

```bash
git init
git add .
git commit -m "API login minimal: registro y autenticación"
# Cree un repo en GitHub y luego:
git branch -M main
git remote add origin https://github.com/USUARIO/REPO.git
git push -u origin main
```

Incluya un archivo de texto con el **enlace del repositorio** en la carpeta comprimida que entregará.

---

## 6) Estructura del proyecto

```
SEBASTIAN_CACERES_AA5_EV01/
├─ src/
│  ├─ app.js
│  ├─ db.js
│  ├─ routes/
│  │  └─ auth.routes.js
│  └─ controllers/
│     └─ auth.controller.js
├─ sql/
│  └─ init.sql
├─ .env.example
├─ package.json
└─ README.md
```

---

## 7) Notas

- Las contraseñas se almacenan cifradas con **bcrypt**.
- No se usan tokens ni sesiones; el objetivo es un **mensaje** de éxito o error.
- Código con comentarios para facilitar su revisión.
