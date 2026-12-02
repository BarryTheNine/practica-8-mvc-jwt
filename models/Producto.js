const mongoose = require('mongoose')

// Schema del producto: define los campos y sus validaciones
const productoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio']
    },
    descripcion: {
        type: String,
        required: [true, 'La descripcion es obligatoria']
    },
    precio: {
        type: Number,
        required: [true, 'El precio es obligatorio'],
        min: [0, 'El precio no puede ser negativo']
    },
    // Reto opcional: fecha de creación (por defecto, el momento actual)
    creadoEn: {
        type: Date,
        default: Date.now
    }
})

// Exportar el modelo para usarlo en app.js
module.exports = mongoose.model('Producto', productoSchema)
