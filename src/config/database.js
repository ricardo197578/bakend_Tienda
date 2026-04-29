// Importa la clase Pool desde el módulo 'pg' (node-postgres)
// Pool administra un conjunto de conexiones a la base de datos
const { Pool } = require('pg');

// Crea una nueva instancia del pool de conexiones con la configuración
const pool = new Pool({
  user: 'u0_a242',      // Usuario de PostgreSQL que hará la conexión
  host: 'localhost',    // Dirección del servidor DB (localhost = misma máquina)
  database: 'tienda',   // Nombre de la base de datos a la que conectarse
  //password: 'tu_password', // Contraseña del usuario (comentada, no se usa)
  port: 5432,           // Puerto por defecto de PostgreSQL
});

// Intenta establecer una conexión de prueba con la base de datos
pool.connect()
  // Si la conexión es exitosa, muestra mensaje de éxito con emoji verde
  .then(() => console.log("✅ Conectado a PostgreSQL"))
  // Si hay error, muestra mensaje de error con emoji rojo y el error
  .catch(err => console.error("❌ Error conexión DB:", err));

// Exporta el pool para que pueda ser usado en otros archivos del proyecto
module.exports = pool;
