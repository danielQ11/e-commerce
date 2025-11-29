console.log('=== INICIO DEL SCRIPT DE CARGA DE DATOS ===\n');

// 1. Cargar variables de entorno
console.log('1. Cargando variables de entorno...');
require('dotenv').config({ path: '.env.local' });

// Verificar que MONGODB_URI esté definida
if (!process.env.MONGODB_URI) {
  console.error('❌ ERROR: La variable de entorno MONGODB_URI no está definida en .env.local');
  process.exit(1);
}
console.log('   ✓ MONGODB_URI encontrada:', process.env.MONGODB_URI);

// 2. Conectar a MongoDB
console.log('\n2. Conectando a MongoDB...');
const mongoose = require('mongoose');

// Configurar opciones de conexión
const options = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 10000, // 10 segundos de timeout
  socketTimeoutMS: 45000, // 45 segundos de timeout
};

// Datos de ejemplo
const sampleProducts = [
  {
    name: 'Camiseta Básica',
    description: 'Camiseta de algodón 100% de alta calidad',
    price: 19.99,
    image: 'https://ejemplo.com/camiseta.jpg',
    category: 'ropa',
    stock: 50
  },
  {
    name: 'Pantalón Vaquero',
    description: 'Pantalón vaquero ajustado para hombre',
    price: 49.99,
    image: 'https://ejemplo.com/vaquero.jpg',
    category: 'ropa',
    stock: 30
  },
  {
    name: 'Zapatillas Deportivas',
    description: 'Zapatillas cómodas para correr',
    price: 79.99,
    image: 'https://ejemplo.com/zapatillas.jpg',
    category: 'calzado',
    stock: 25
  }
];

// Función principal
async function seedDatabase() {
  try {
    // 3. Conectar a la base de datos
    console.log('\n3. Estableciendo conexión con MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, options);
    console.log('   ✓ Conexión exitosa con MongoDB');

    // 4. Cargar el modelo de Producto
    console.log('\n4. Cargando modelo de Producto...');
    const Product = require('../models/Product');
    
    // 5. Eliminar productos existentes
    console.log('\n5. Eliminando productos existentes...');
    const deleteResult = await mongoose.connection.db.collection('products').deleteMany({});
    console.log(`   ✓ Se eliminaron ${deleteResult.deletedCount} productos existentes`);
    
    // 6. Insertar productos de ejemplo
    console.log('\n6. Insertando productos de ejemplo...');
    const result = await mongoose.connection.db.collection('products').insertMany(sampleProducts);
    console.log(`   ✓ Se insertaron ${result.insertedCount} productos`);
    
    // 7. Mostrar resumen
    console.log('\n=== RESUMEN ===');
    console.log(`- Productos insertados: ${result.insertedCount}`);
    console.log('\n✅ Base de datos poblada exitosamente!\n');
    
  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
    
    if (error.name === 'MongoServerSelectionError') {
      console.error('\nPosibles soluciones:');
      console.error('1. Verifica tu conexión a internet');
      console.error('2. Asegúrate de que tu IP está en la lista blanca de MongoDB Atlas');
      console.error('3. Verifica que la URL de conexión sea correcta');
      console.error('4. Revisa que el cluster de MongoDB Atlas esté en línea\n');
    }
    
    process.exit(1);
  } finally {
    // Cerrar la conexión
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.close();
      console.log('\nConexión a MongoDB cerrada');
    }
    process.exit(0);
  }
}

// Ejecutar el script
seedDatabase();