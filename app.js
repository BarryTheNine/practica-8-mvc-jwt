// Cargar las variables de entorno del archivo .env (debe ir al inicio)
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()
app.use(express.json())

// Montar las rutas: app.js ya no contiene la lógica, solo las conecta
app.use('/auth', require('./routes/authRoutes'))
app.use('/productos', require('./routes/productoRoutes'))

// Conectar a MongoDB y, solo si se conecta, levantar el servidor
async function iniciar() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('Falta MONGODB_URI en el archivo .env')
        }
        if (!process.env.JWT_SECRET) {
            throw new Error('Falta JWT_SECRET en el archivo .env')
        }

        await mongoose.connect(process.env.MONGODB_URI)
        console.log('Conectado a MongoDB')

        const puerto = process.env.PORT || 3000
        app.listen(puerto, () => {
            console.log(`Servidor corriendo en http://localhost:${puerto}`)
        })
    } catch (error) {
        console.error('Error al iniciar el servidor:', error.message)
        process.exit(1)
    }
}

iniciar()
