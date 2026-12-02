const express = require('express')
const router = express.Router()
const { registrar, login } = require('../controllers/authController')

// Rutas públicas de autenticación (montadas en /auth)
router.post('/registro', registrar)
router.post('/login', login)

module.exports = router
