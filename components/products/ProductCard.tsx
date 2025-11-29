import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    stock: number;
    rating?: number;
  };
  onDelete?: (id: string) => void;
}

export default function ProductCard({ product, onDelete }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="group relative bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={product.image || '/placeholder-product.jpg'}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay con información */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <span className="inline-block px-3 py-1 bg-indigo-600/90 text-white text-xs font-medium rounded-full">
              {product.category}
            </span>
          </div>
        </div>
        
        {/* Badge de stock bajo */}
        {product.stock < 10 && (
          <span className="absolute top-3 right-3 bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg">
            Bajo stock
          </span>
        )}
      </div>
      
      <div className="p-5">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-white mb-2 line-clamp-1 group-hover:text-indigo-400 transition-colors duration-200">
            {product.name}
          </h3>
          <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              ${product.price.toFixed(2)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {product.stock} unidades disponibles
            </p>
          </div>
          
          {/* Stock indicator */}
          <div className={`w-2 h-2 rounded-full ${
            product.stock > 20 ? 'bg-emerald-500' : 
            product.stock > 10 ? 'bg-amber-500' : 'bg-rose-500'
          }`}></div>
        </div>
        
        <div className="flex gap-2">
          <Link
            href={`/dashboard/edit/${product._id}`}
            className="flex-1 flex items-center justify-center px-3 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors duration-200"
          >
            <FiEdit2 className="mr-1.5 h-3.5 w-3.5" />
            Editar
          </Link>
          {onDelete && (
            <button
              onClick={() => onDelete(product._id)}
              className="flex-1 flex items-center justify-center px-3 py-2 bg-rose-600/20 text-rose-400 text-sm font-medium rounded-lg hover:bg-rose-600/30 transition-colors duration-200"
            >
              <FiTrash2 className="mr-1.5 h-3.5 w-3.5" />
              Eliminar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
