import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Product from '@/models/Product';

// Obtener todos los productos
export async function GET() {
  try {
    console.log('Conectando a MongoDB...');
    await dbConnect();
    console.log('Conexión a MongoDB establecida');
    
    console.log('Buscando productos...');
    const products = await Product.find({}).sort({ createdAt: -1 });
    console.log(`Se encontraron ${products.length} productos`);
    
    return NextResponse.json(products);
  } catch (error: any) {
    console.error('Error en GET /api/products:', error);
    
    // Detectar si es un error de conexión
    if (error.name === 'MongooseServerSelectionError') {
      return NextResponse.json(
        { 
          error: 'Error de conexión a la base de datos',
          message: 'No se pudo conectar a MongoDB. Asegúrate de que el servidor esté en ejecución.'
        },
        { status: 503 }
      );
    }
    
    return NextResponse.json(
      { 
        error: 'Error al obtener los productos',
        message: error.message || 'Error desconocido'
      },
      { status: 500 }
    );
  }
}

// Crear un nuevo producto
export async function POST(request: Request) {
  try {
    const data = await request.json();
    console.log('Datos recibidos:', data); // Log para depuración
    
    await dbConnect();
    console.log('Conexión a MongoDB establecida'); // Log para depuración
    
    // Validar campos requeridos
    if (!data.name || !data.price || !data.category) {
      return NextResponse.json(
        { error: 'Nombre, precio y categoría son campos requeridos' },
        { status: 400 }
      );
    }
    
    // Asegurar que los campos numéricos sean números
    if (isNaN(Number(data.price)) || isNaN(Number(data.stock || 0))) {
      return NextResponse.json(
        { error: 'Precio y stock deben ser números válidos' },
        { status: 400 }
      );
    }
    
    const product = new Product({
      name: data.name,
      description: data.description || '',
      price: Number(data.price),
      image: data.image || '/placeholder-product.jpg',
      category: data.category,
      stock: Number(data.stock || 0),
      rating: data.rating ? Number(data.rating) : 0,
    });
    
    console.log('Producto a guardar:', product); // Log para depuración
    
    const savedProduct = await product.save();
    console.log('Producto guardado:', savedProduct); // Log para depuración
    
    return NextResponse.json(savedProduct, { status: 201 });
  } catch (error: any) {
    console.error('Error al crear el producto:', error);
    
    // Manejar errores de validación de Mongoose
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((err: any) => err.message);
      return NextResponse.json(
        { error: 'Error de validación', details: errors },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { 
        error: 'Error al crear el producto',
        message: error.message || 'Error desconocido'
      },
      { status: 500 }
    );
  }
}
