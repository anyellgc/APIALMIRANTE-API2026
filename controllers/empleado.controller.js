const Empleado = require('../models/empleado.model');// aca require al empleado.js qeu esta en la carpeta models=('../models/empleado')
const empleadoCtrl = {};// crea una constante empleadoCtrl que contieneun objecto
// se crea tipo constante= const empleadoCtrl para que no sea elimina pero la informacion puede cambiar por que es un objecto por eso lo pones de esta forma = {};
/* el const deja modificar los valores del objeto pero no deja asignarle oteo objeto a la constante
con let si dejaria pero en este caso es mejor utilizar el const*/
/**
  /* DEFINO LOS METODOS  */
//Obtener todos los empleados
empleadoCtrl.getEmpleados = async (req, res) => {//metodo geTEmpleado trae toda la informacion de la base de datos-- async=metodo ansincrono - no necesariamente va al mismo tiempo
  const empleados = await Empleado.find(); // find=encuentra la informacion de la base de datos y la guarda en la constante empleado  eje Empleado.find() --await= hace que epere la informacion que viene del servidor para que siga funcionado y no se pare el programa--  se guarda en la contante empleado =const empleados
  //
  res.json(empleados);   // como respuesta devuelve el empleado
}
// Crear empleados

empleadoCtrl.createEmpleados = async (req, res) => { //metodo createEmpleados para crear empleados--req= representa el pedido que se hace y el res=representa la respuesta que se eviara devueta-- async se pone para poder usar el await
  const empleado = new Empleado(req.body); // crea un empleado que con lo que va a recibir del req.body =body el cuerpo del pedido y que me cre un empleaod con esa informacion
  await empleado.save();    // lo guarda
  res.json({
    'status': 'Empleado guardado'
  });
}
//Conseguir un Unico empleado
empleadoCtrl.getUnicoEmpleado = async (req, res) => {
  const empleadoUnico = await Empleado.findById(req.params.id); // utiliza findById =para encontrar por el id el empleado que se solicita
res.json(empleadoUnico);// devuelve la informacion del empleado como repuesta
}

//Actualizar empleado
  empleadoCtrl.editarEmpleado = async (req, res) => {
      const { id } = req.params; //Aquí se extrae el parámetro id desde el objeto req.params. Esto sugiere que este controlador espera que el cliente proporcione un parámetro de ruta llamado id
      const emepleadoEdit = { // se crea el objeto
          name: req.body.name, // se le asigna lo que tiene la peticion=req en el cuerpo en name a  name que tiene el objeto y los mismo para la siguiente position,office, salary
          position: req.body.position,
          office: req.body.office,
          salary: req.body.salary
      };
      await Empleado.findByIdAndUpdate(id, { $set: emepleadoEdit }, { new: true }); // findByIdAndUpdate encuentra por id el empleada y lo va a actulizar con los valores que se guardaron el el obejto emepleadoEdit
      res.json({status: 'Empleado Actualizado'});
  }

  // Eliminar empleado
  empleadoCtrl.eliminarEmpleado = async (req, res) => {
      await Empleado.findByIdAndDelete(req.params.id);//findByIdAndDelete= enecuentra al empleado por el id y lo va a eliminar
      res.json({status: 'Empleado Eliminado'});
  }

  //exporto el módulo
  module.exports = empleadoCtrl; //Lo que se hace al crear un módulo es exportarlo para que sea utilizado en cualquier parte de la aplicación