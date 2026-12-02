const mongoose = require('mongoose')

// Schema del usuario: define los campos y sus validaciones
const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'El email es obligatorio'],
        unique: true,      // no puede haber dos usuarios con el mismo email
        lowercase: true,   // "Ana@Correo.com" y "ana@correo.com" son el mismo email
        trim: true
    },
    // Aquí se guarda la contraseña ya encriptada con bcrypt (nunca en texto plano)
    password: {
        type: String,
        required: [true, 'La contraseña es obligatoria']
    }
})

// Exportar el modelo para usarlo en el controlador de autenticación
module.exports = mongoose.model('Usuario', usuarioSchema)
