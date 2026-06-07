const express = require('express') // requiere modulo de express - que es el framework de node.js
const morgan = require('morgan'); // es un middleware que ayuda a ver las peticiones que llegan al servidor, es como un registro de las peticiones
const cors = require('cors'); // es un middleware que ayuda a permitir el acceso a la API desde otros dominios, es decir, permite que el servidor pueda recibir peticiones desde otros sitios web
const app = express(); // la constante app tendrá ahora todo el funcionamiento del servidor --la variable se llama app-- express(), es como un metodo que se va ha ejecutar
const { mongoose } = require('./database'); // no se quiere todo el archivo sino la conexión
/** * Se crea una REST API, es la manera de decirle al servidor que reciba y envíe datos */
const productoRoutes = require('./routes/producto.routes');
// Configuraciones
app.set('port', process.env.PORT || 3000); //puerto por donde escucha el servidor--process.env.PORT esto se hace para cuando ya se sube al servidor si el puerto 3000 esta ocupado tome otro puerto--port en este caso es el nombre de la variable y app es para usar todo lo que contiene express y se usa con set para configurar
app.use(morgan('dev'));// esto es para poder usar o ejecutar el morgan con el dev
app.use(express.json()); // método que ayuda a convertir el código para que el servidor pueda entender lo que viene del cliente. en este caso en formato json
app.use(cors({ origin: 'http://localhost:4200' })); // método para comunicar con el cliente
// rutas de nuestro servidor
app.use('/api/empleados', require('./routes/empleado.routes'));// para verlo en el navegador debo de poner La ruta raiz en el navegador o postman Localhost:3000/api/empleados
app.use('/api/productos', productoRoutes);
// Iniciando el servidor
app.listen(app.get('port'), () => {// esta es una mejor manera de configurar el puerto
    console.log('server activo en el puerto', app.get('port'));// mensaje que se muestra en la consola cuando el servidor esta activo
});