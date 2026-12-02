const jwt = require('jsonwebtoken')

// Middleware: solo deja pasar la petición si trae un token JWT válido
// Se espera el encabezado:  Authorization: Bearer TU_TOKEN
const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    // El encabezado debe existir y empezar con "Bearer "
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Falta el token de autenticacion' })
    }

    // Quitar "Bearer " para quedarnos solo con el token
    const token = encabezado.split(' ')[1]

    try {
        // Si el token es falso, fue alterado o ya expiró, jwt.verify lanza un error
        const datos = jwt.verify(token, process.env.JWT_SECRET)

        // Guardar los datos del token (ej. el id) para que los use el controlador
        req.usuario = datos
        next()
    } catch (error) {
        return res.status(401).json({ mensaje: 'Token invalido o expirado' })
    }
}

module.exports = verificarToken
