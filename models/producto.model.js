const mongoose = require('mongoose');
const { Schema } = mongoose;

const ProductoSchema = new Schema(
{
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true
    },
    descripcion: {
        type: String,
        required: [true, 'La descripción es obligatoria']
    },
    precio: {
        type: Number,
        required: [true, 'El precio es obligatorio'],
        min: [0, 'El precio no puede ser negativo']
    },
    stock: {
        type: Number,
        required: [true, 'El stock es obligatorio'],
        min: [0, 'El stock no puede ser negativo']
    }
},
{
    timestamps: true,
    versionKey: false
}
);

module.exports = mongoose.model('Producto', ProductoSchema);