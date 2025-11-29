import dbConnect from '@/lib/dbConnect';
import Product from '@/models/Product';

type IProduct = {
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
};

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
  },
  {
    name: 'Gorra de Béisbol',
    description: 'Gorra ajustable de algodón',
    price: 15.99,
    image: 'https://ejemplo.com/gorra.jpg',
    category: 'accesorios',
    stock: 40
  },
  {
    name: 'Mochila Urbana',
    description: 'Mochila resistente para el día a día',
    price: 39.99,
    image: 'https://ejemplo.com/mochila.jpg',
    category: 'accesorios',
    stock: 20
  }
];

async function seedDatabase() {
  try {
    console.log('Conectando a la base de datos...');
    await dbConnect();
    
    console.log('Eliminando productos existentes...');
    await Product.deleteMany({});
    
    console.log('Insertando productos de ejemplo...');
    const createdProducts = await Product.insertMany(sampleProducts);
    
    console.log(`\n¡Se han insertado ${createdProducts.length} productos correctamente!\n`);
    console.log('Productos insertados:');
    createdProducts.forEach((product: { name: string; price: number }) => {
      console.log(`- ${product.name} ($${product.price})`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error al poblar la base de datos:', error);
    process.exit(1);
  }
}

// Manejo de errores no capturados
process.on('unhandledRejection', (error) => {
  console.error('Unhandled Rejection:', error);
  process.exit(1);
});

seedDatabase();
