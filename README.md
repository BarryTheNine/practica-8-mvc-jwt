# Práctica 8 - API de productos con MVC y JWT

API REST con Node.js, Express y Mongoose, organizada con la arquitectura MVC y con autenticación mediante JWT. Solo los usuarios con token válido pueden crear, actualizar o eliminar productos.

## Estructura

```
├── app.js                  configura Express, conecta a MongoDB y monta las rutas
├── models/                 Producto.js y Usuario.js (schemas de Mongoose)
├── controllers/            productoController.js y authController.js (lógica)
├── routes/                 productoRoutes.js y authRoutes.js (método + ruta -> controlador)
└── middlewares/auth.js     verifica el token JWT
```

## Cómo ejecutar

1. Instala las dependencias:

```bash
npm install
```

2. Crea un archivo `.env` en la raíz (copia `.env.example`) con tus datos:

```
MONGODB_URI=mongodb+srv://usuario:clave@cluster0.xxxxx.mongodb.net/tienda
PORT=3000
JWT_SECRET=una_clave_larga_y_dificil_de_adivinar
```

3. Inicia el servidor:

```bash
npm run dev
```

## Rutas

| Método | Ruta | Acción | Acceso |
|--------|------|--------|--------|
| POST | /auth/registro | Registrar un usuario | Público |
| POST | /auth/login | Iniciar sesión y recibir el token | Público |
| GET | /productos | Listar todos los productos | Público |
| GET | /productos/:id | Obtener un producto por id | Público |
| POST | /productos | Crear un producto | Requiere token |
| PUT | /productos/:id | Actualizar un producto | Requiere token |
| DELETE | /productos/:id | Eliminar un producto | Requiere token |

Para las rutas protegidas se envía el encabezado `Authorization: Bearer TU_TOKEN`.

Los archivos `.env` y `node_modules` no se suben a GitHub (están en `.gitignore`).
