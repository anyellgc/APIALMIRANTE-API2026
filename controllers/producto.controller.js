const Producto = require('../models/producto.model');

const productoCtrl = {};

// Obtener todos
productoCtrl.getProductos = async (req, res) => {
    const productos = await Producto.find();
    res.json(productos);
};

// Crear
productoCtrl.createProducto = async (req, res) => {
    const producto = new Producto(req.body);
    await producto.save();

    res.json({
        status: 'Producto Guardado'
    });
};

// Obtener uno
productoCtrl.getProducto = async (req, res) => {
    const producto = await Producto.findById(req.params.id);
    res.json(producto);
};

// Actualizar
productoCtrl.editarProducto = async (req, res) => {

    const { id } = req.params;

    const productoEdit = {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        precio: req.body.precio,
        stock: req.body.stock
    };

    await Producto.findByIdAndUpdate(
        id,
        { $set: productoEdit },
        { new: true }
    );

    res.json({
        status: 'Producto Actualizado'
    });
};

// Eliminar
productoCtrl.eliminarProducto = async (req, res) => {
    await Producto.findByIdAndDelete(req.params.id);

    res.json({
        status: 'Producto Eliminado'
    });
};

module.exports = productoCtrl;