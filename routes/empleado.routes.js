const express = require('express');// requiere el modulo de express que es el framework de node.js
const router = express.Router();// crea un enrutador de express que se va a utilizar para manejar las rutas de la API

const empleadoCtrl = require('../controllers/empleado.controller'); //es para poder usar loq ue tiene empleado.controller dodne estan los metodos

router.get('/', empleadoCtrl.getEmpleados); // Rutas más limpias(obtener empleados) //empleadoCtrl.getEmpleados= llama al objeto'empleadoCtrl.' para poder usar el metodo 'getEmpleados' --la clase es empleado.controller

router.post('/', empleadoCtrl.createEmpleados);// guardar

router.get('/:id', empleadoCtrl.getUnicoEmpleado);//obtiene un único empleado

router.put('/:id',empleadoCtrl.editarEmpleado); // Actualizar datos(uno a la vez)

router.delete('/:id', empleadoCtrl.eliminarEmpleado); // Eliminar empleado

module.exports = router; // exporta el enrutador para que pueda ser utilizado en otros archivos, en este caso en index.js