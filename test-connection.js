console.log('=== PRUEBA DE CONEXIÓN ===');

// 1. Cargar variables de entorno
console.log('\n1. Cargando variables de entorno...');
require('dotenv').config({ path: '.env.local' });

// Mostrar la URI de conexión (ocultando la contraseña)
const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  console.error('❌ ERROR: La variable MONGODB_URI no está definida en .env.local');
  process.exit(1);
}

// Mostrar la URI con la contraseña oculta
const maskedUri = mongoUri.replace(/:[^:]+@/, ':***@');
console.log('   ✓ MONGODB_URI:', maskedUri);

// 2. Intentar conectar a MongoDB
console.log('\n2. Intentando conectar a MongoDB...');
const mongoose = require('mongoose');

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000
})
  .then(() => {
    console.log('✅ Conexión exitosa con MongoDB!');
    console.log('   - Base de datos:', mongoose.connection.name);
    console.log('   - Host:', mongoose.connection.host);
    process.exit(0);
  })
  .catch(error => {
    console.error('❌ Error de conexión:');
    console.error('   - Código:', error.code);
    console.error('   - Mensaje:', error.message);
    console.error('\nPosibles soluciones:');
    console.error('1. Verifica tu conexión a internet');
    console.error('2. Asegúrate de que tu IP está en la lista blanca de MongoDB Atlas');
    console.error('3. Verifica que la URL de conexión sea correcta');
    console.error('4. Revisa que el cluster de MongoDB Atlas esté en línea');
    process.exit(1);
  });
