const Producto = require('../models/Producto')

// Responde según el tipo de error que lance Mongoose
function manejarError(res, error) {
    // El id no tiene un formato válido de MongoDB
    if (error.name === 'CastError') {
        return res.status(400).json({ mensaje: 'Id no valido' })
    }

    // Falló alguna validación del schema (campo obligatorio, precio negativo, etc.)
    if (error.name === 'ValidationError') {
        const detalles = Object.values(error.errors).map(e => {
            // Si el valor no se puede convertir (ej. precio: "abc"), mensaje más claro
            return e.name === 'CastError' ? `El campo ${e.path} tiene un valor no valido` : e.message
        }).join(', ')
        return res.status(400).json({ mensaje: detalles })
    }

    // Cualquier otro error es del servidor
    console.error(error)
    res.status(500).json({ mensaje: 'Error del servidor' })
}

// GET - Listar todos los productos (del más reciente al más antiguo)
const listarProductos = async (req, res) => {
    try {
        const productos = await Producto.find().sort({ creadoEn: -1 })
        res.json(productos)
    } catch (error) {
        manejarError(res, error)
    }
}

// GET - Obtener un producto por id
const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        manejarError(res, error)
    }
}

// POST - Crear un nuevo producto (requiere token)
const crearProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Si falta algún campo, el schema lanza un ValidationError (400)
        const nuevoProducto = await Producto.create({ nombre, descripcion, precio })

        res.status(201).json(nuevoProducto)
    } catch (error) {
        manejarError(res, error)
    }
}

// PUT - Actualizar un producto existente (requiere token)
const actualizarProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // En las actualizaciones Mongoose no exige los campos obligatorios,
        // así que se revisa a mano que lleguen los tres
        if (!nombre || !descripcion || precio === undefined || precio === '') {
            return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
        }

        // new: true devuelve el producto ya actualizado
        // runValidators: true aplica las validaciones del schema (precio no negativo)
        const actualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true }
        )

        if (!actualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(actualizado)
    } catch (error) {
        manejarError(res, error)
    }
}

// DELETE - Eliminar un producto (requiere token)
const eliminarProducto = async (req, res) => {
    try {
        const eliminado = await Producto.findByIdAndDelete(req.params.id)

        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json({ mensaje: 'Producto eliminado', producto: eliminado })
    } catch (error) {
        manejarError(res, error)
    }
}

module.exports = {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}
