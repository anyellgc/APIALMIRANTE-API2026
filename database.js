const dns = require('dns');

// Forzar DNS públicos
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');

const URI = 'mongodb+srv://anyellgc:w66lR4RiATktf9I7@cluster0.c4oobiu.mongodb.net/Almirante';

mongoose.connect(URI, {
    serverSelectionTimeoutMS: 10000
})
.then(() => {
    console.log('Base de datos conectada');
})
.catch(err => {
    console.error('Error completo:', err);
});

module.exports = mongoose;