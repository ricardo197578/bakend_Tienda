// Importa el módulo 'app' desde el archivo './src/app.js'
// (se asume que ese archivo exporta una aplicación Express configurada)
const app = require('./src/app');

// Define el número de puerto en el que el servidor escuchará peticiones
const PORT = 3000;

// Inicia el servidor HTTP haciendo que 'app' escuche en el puerto definido
app.listen(PORT, () => {
  // Callback que se ejecuta una vez que el servidor se ha iniciado correctamente
  // Muestra un mensaje en consola con el puerto activo
  console.log(`🚀 Servidor en http://localhost:${PORT}`);
});
