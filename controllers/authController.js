const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// Arma el objeto de usuario que se devuelve al cliente (SIN la contraseña)
function datosPublicos(usuario) {
    return {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email
    }
}

// POST /auth/registro - Registrar un usuario nuevo
const registrar = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Los tres campos son obligatorios y deben ser texto
        // (revisar el tipo evita que lleguen objetos raros a la consulta o a bcrypt)
        if (!nombre || !email || !password ||
            typeof nombre !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({ mensaje: 'Los campos nombre, email y password son obligatorios' })
        }

        // Se normaliza igual que en el schema para comparar correctamente
        const emailNormalizado = email.trim().toLowerCase()

        // Si ya existe un usuario con ese email, responder 409 (conflicto)
        const existente = await Usuario.findOne({ email: emailNormalizado })
        if (existente) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
        }

        // Encriptar la contraseña (10 = rondas de "salt") antes de guardarla
        const passwordEncriptado = await bcrypt.hash(password, 10)

        const usuario = await Usuario.create({
            nombre,
            email: emailNormalizado,
            password: passwordEncriptado
        })

        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: datosPublicos(usuario)
        })
    } catch (error) {
        // 11000 = email duplicado detectado por el índice único de MongoDB
        // (pasa si dos registros iguales llegan casi al mismo tiempo)
        if (error.code === 11000) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
        }
        if (error.name === 'ValidationError') {
            const detalles = Object.values(error.errors).map(e => e.message).join(', ')
            return res.status(400).json({ mensaje: detalles })
        }
        console.error(error)
        res.status(500).json({ mensaje: 'Error del servidor' })
    }
}

// POST /auth/login - Iniciar sesión y recibir el token JWT
const login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({ mensaje: 'Los campos email y password son obligatorios' })
        }

        // Mismo mensaje para "email no existe" y "contraseña incorrecta",
        // así no se revela si un correo está registrado
        const credencialesInvalidas = { mensaje: 'Credenciales invalidas' }

        const usuario = await Usuario.findOne({ email: email.trim().toLowerCase() })
        if (!usuario) {
            return res.status(401).json(credencialesInvalidas)
        }

        // Comparar la contraseña recibida con la encriptada guardada en la base de datos
        const coincide = await bcrypt.compare(password, usuario.password)
        if (!coincide) {
            return res.status(401).json(credencialesInvalidas)
        }

        // Credenciales correctas: generar token con el id del usuario, válido por 1 hora
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        res.json({
            mensaje: 'Login exitoso',
            token,
            usuario: datosPublicos(usuario)
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({ mensaje: 'Error del servidor' })
    }
}

module.exports = { registrar, login }
