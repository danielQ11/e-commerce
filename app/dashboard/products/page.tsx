'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useI18n } from '@/contexts/I18nProvider';
import { FiPackage, FiPlus, FiEdit2, FiTrash2, FiSearch, FiFilter, FiEye, FiDollarSign, FiBox, FiTag, FiX } from 'react-icons/fi';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ImageUpload from '@/components/ImageUpload';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  status: 'active' | 'inactive' | 'out-of-stock';
  createdAt: string;
}

export default function ProductsPage() {
  const { t } = useI18n();
  const [isClient, setIsClient] = useState(false);
  const [products, setProducts] = useState<Product[]>([
    {
      id: '001',
      name: 'Cyber Keyboard RGB',
      description: 'Mechanical keyboard with RGB lighting',
      price: 299.99,
      category: 'Electronics',
      stock: 45,
      image: 'https://images.unsplash.com/photo-1597889213118-4b5d5c5e8e9e?w=300',
      status: 'active',
      createdAt: '2024-01-15'
    },
    {
      id: '002',
      name: 'Neon Gaming Mouse',
      description: 'High-precision gaming mouse with LED effects',
      price: 89.99,
      category: 'Electronics',
      stock: 0,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300',
      status: 'out-of-stock',
      createdAt: '2024-01-14'
    },
    {
      id: '003',
      name: 'LED Monitor 27"',
      description: '4K monitor with HDR support',
      price: 599.99,
      category: 'Displays',
      stock: 12,
      image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300',
      status: 'active',
      createdAt: '2024-01-13'
    },
    {
      id: '004',
      name: 'Cyber Headset',
      description: 'Wireless gaming headset with surround sound',
      price: 149.99,
      category: 'Audio',
      stock: 28,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300',
      status: 'active',
      createdAt: '2024-01-12'
    }
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const categories = ['all', 'Electronics', 'Displays', 'Audio', 'Accessories'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const stats = {
    total: products.length,
    active: products.filter(p => p.status === 'active').length,
    outOfStock: products.filter(p => p.status === 'out-of-stock').length,
    totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0)
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'green';
      case 'inactive': return 'yellow';
      case 'out-of-stock': return 'red';
      default: return 'gray';
    }
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const deletedProduct = products.find(p => p.id === id);
      setProducts(products.filter(p => p.id !== id));
      toast.success(`Product "${deletedProduct?.name}" deleted successfully!`, {
        position: 'top-right',
        autoClose: 3000,
        theme: 'dark',
        style: {
          background: 'rgba(0, 0, 0, 0.9)',
          border: '1px solid rgba(34, 197, 94, 0.5)',
          borderRadius: '0.5rem',
          backdropFilter: 'blur(12px)',
        }
      });
    }
  };

  const handleAddProduct = (productData: Partial<Product>) => {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: productData.name || '',
      description: productData.description || '',
      price: productData.price || 0,
      category: productData.category || 'Electronics',
      stock: productData.stock || 0,
      image: productData.image || '',
      status: productData.status || 'active',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setProducts([...products, newProduct]);
    setShowAddModal(false);
    toast.success(`Product "${newProduct.name}" added successfully!`, {
      position: 'top-right',
      autoClose: 3000,
      theme: 'dark',
      style: {
        background: 'rgba(0, 0, 0, 0.9)',
        border: '1px solid rgba(34, 197, 94, 0.5)',
        borderRadius: '0.5rem',
        backdropFilter: 'blur(12px)',
      }
    });
  };

  const handleEditProduct = (productData: Partial<Product>) => {
    if (!editingProduct) return;
    
    const updatedProducts = products.map(p => 
      p.id === editingProduct.id 
        ? { ...p, ...productData }
        : p
    );
    setProducts(updatedProducts);
    setEditingProduct(null);
    toast.success(`Product "${productData.name}" updated successfully!`, {
      position: 'top-right',
      autoClose: 3000,
      theme: 'dark',
      style: {
        background: 'rgba(0, 0, 0, 0.9)',
        border: '1px solid rgba(34, 197, 94, 0.5)',
        borderRadius: '0.5rem',
        backdropFilter: 'blur(12px)',
      }
    });
  };

  const checkCloudinaryConfig = () => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
    
    // Debug: Verificar qué está leyendo realmente
    console.log('=== CLOUDINARY DEBUG ===');
    console.log('Cloud Name:', cloudName);
    console.log('API Key:', apiKey ? 'CONFIGURED' : 'NOT SET');
    console.log('Upload Preset:', uploadPreset);
    console.log('Upload Preset Length:', uploadPreset?.length);
    console.log('Upload Preset Trimmed:', uploadPreset?.trim());
    console.log('========================');
    
    const configInfo = (
      <div className="bg-black/90 p-4 rounded-lg border border-cyan-400/30">
        <h4 className="text-lg font-black text-cyan-400 font-mono mb-3">[CLOUDINARY CONFIG]</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-cyan-400/60 font-mono">Cloud Name:</span>
            <span className={cloudName ? "text-green-400 font-mono" : "text-red-400 font-mono"}>
              {cloudName || "NOT SET"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-cyan-400/60 font-mono">API Key:</span>
            <span className={apiKey ? "text-green-400 font-mono" : "text-red-400 font-mono"}>
              {apiKey ? "CONFIGURED" : "NOT SET"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-cyan-400/60 font-mono">Upload Preset:</span>
            <span className={uploadPreset ? "text-green-400 font-mono" : "text-red-400 font-mono"}>
              {uploadPreset || "NOT SET"}
            </span>
          </div>
        </div>
        
        <div className="mt-3 pt-3 border-t border-cyan-400/20">
          <p className="text-cyan-300 font-mono text-xs">
            {cloudName && apiKey && uploadPreset 
              ? "✅ Cloudinary is ready for image uploads!"
              : "⚠️ Configure Cloudinary in .env.local to enable uploads"}
          </p>
        </div>
      </div>
    );

    toast(configInfo, {
      position: 'top-center',
      autoClose: 8000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: 'dark',
      className: 'bg-black/90 border border-cyan-400/50 backdrop-blur-xl',
      bodyClassName: 'p-0',
      style: {
        background: 'rgba(0, 0, 0, 0.9)',
        border: '1px solid rgba(34, 211, 238, 0.5)',
        borderRadius: '0.5rem',
        backdropFilter: 'blur(12px)',
      }
    });
  };

  const handleViewProduct = (product: Product) => {
    const productDetails = (
      <div className="bg-black/90 p-4 rounded-lg border border-cyan-400/30">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-lg font-black text-cyan-400 font-mono">{product.name}</h4>
          <span className={`px-2 py-1 rounded text-xs font-mono ${
            product.status === 'active' 
              ? 'bg-green-500/20 text-green-400' 
              : product.status === 'out-of-stock'
              ? 'bg-red-500/20 text-red-400'
              : 'bg-yellow-500/20 text-yellow-400'
          }`}>
            {product.status.replace('-', ' ').toUpperCase()}
          </span>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-cyan-400/60 font-mono">Price:</span>
            <span className="text-green-400 font-mono font-black">${product.price}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-cyan-400/60 font-mono">Category:</span>
            <span className="text-cyan-300 font-mono">{product.category}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-cyan-400/60 font-mono">Stock:</span>
            <span className="text-cyan-300 font-mono">{product.stock} units</span>
          </div>
          <div className="flex justify-between">
            <span className="text-cyan-400/60 font-mono">Created:</span>
            <span className="text-cyan-300 font-mono">{product.createdAt}</span>
          </div>
        </div>
        
        <div className="mt-3 pt-3 border-t border-cyan-400/20">
          <p className="text-cyan-400/60 font-mono text-xs mb-1">Description:</p>
          <p className="text-cyan-300 font-mono text-xs">{product.description}</p>
        </div>
      </div>
    );

    toast(productDetails, {
      position: 'top-right',
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: 'dark',
      className: 'bg-black/90 border border-cyan-400/50 backdrop-blur-xl',
      bodyClassName: 'p-0',
      style: {
        background: 'rgba(0, 0, 0, 0.9)',
        border: '1px solid rgba(34, 211, 238, 0.5)',
        borderRadius: '0.5rem',
        backdropFilter: 'blur(12px)',
      }
    });
  };

  return (
    <DashboardLayout title="[PRODUCTS]" description="[PRODUCT MANAGEMENT]">
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
            [PRODUCT CATALOG]
          </h1>
          <p className="text-cyan-400/60 font-mono mt-2">Manage your product inventory</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-cyan-500/20 rounded-lg">
                <FiPackage className="h-6 w-6 text-cyan-400" />
              </div>
            </div>
            <div className="text-2xl font-black text-cyan-400 font-mono">{stats.total}</div>
            <div className="text-cyan-400/60 text-sm font-mono mt-1">Total Products</div>
          </div>

          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-500/20 rounded-lg">
                <FiBox className="h-6 w-6 text-green-400" />
              </div>
            </div>
            <div className="text-2xl font-black text-cyan-400 font-mono">{stats.active}</div>
            <div className="text-cyan-400/60 text-sm font-mono mt-1">Active Products</div>
          </div>

          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-red-500/20 rounded-lg">
                <FiTag className="h-6 w-6 text-red-400" />
              </div>
            </div>
            <div className="text-2xl font-black text-cyan-400 font-mono">{stats.outOfStock}</div>
            <div className="text-cyan-400/60 text-sm font-mono mt-1">Out of Stock</div>
          </div>

          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-500/20 rounded-lg">
                <FiDollarSign className="h-6 w-6 text-yellow-400" />
              </div>
            </div>
            <div className="text-2xl font-black text-cyan-400 font-mono">${stats.totalValue.toFixed(2)}</div>
            <div className="text-cyan-400/60 text-sm font-mono mt-1">Total Value</div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-4 backdrop-blur-xl mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-cyan-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-black/40 border border-cyan-400/30 rounded-lg text-cyan-300 placeholder-cyan-400/50 focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div className="flex items-center space-x-2">
              <FiFilter className="h-5 w-5 text-cyan-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-black/40 border border-cyan-400/30 rounded-lg px-4 py-2 text-cyan-300 focus:outline-none focus:border-cyan-400"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={checkCloudinaryConfig}
              className="cyber-button flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-purple-400/20 hover:from-purple-500/30 hover:to-purple-400/30 border border-purple-400/50 hover:border-purple-400 rounded-xl text-purple-400 font-black tracking-wider transition-all duration-300"
            >
              <FiPackage className="h-5 w-5" />
              <span>[CLOUDINARY]</span>
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="cyber-button flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-green-400/20 hover:from-green-500/30 hover:to-green-400/30 border border-green-400/50 hover:border-green-400 rounded-xl text-green-400 font-black tracking-wider transition-all duration-300"
            >
              <FiPlus className="h-5 w-5" />
              <span>[ADD PRODUCT]</span>
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-black/60 border border-cyan-400/30 rounded-xl overflow-hidden backdrop-blur-xl hover:border-cyan-400/50 transition-all duration-300">
              {/* Product Image */}
              <div className="relative h-48 bg-black/40">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/300x200/1a1a1a/00ffff?text=NO+IMAGE';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FiPackage className="h-12 w-12 text-cyan-400/30" />
                  </div>
                )}
                <div className="absolute top-2 right-2">
                  <span className={`px-2 py-1 rounded text-xs font-mono ${
                    product.status === 'active' 
                      ? 'bg-green-500/20 text-green-400' 
                      : product.status === 'out-of-stock'
                      ? 'bg-red-500/20 text-red-400'
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {product.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="text-lg font-black text-cyan-400 font-mono mb-1">{product.name}</h3>
                <p className="text-cyan-400/60 text-sm font-mono mb-3 line-clamp-2">{product.description}</p>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="text-xl font-black text-green-400 font-mono">${product.price}</div>
                  <div className="text-sm font-mono text-cyan-400/60">Stock: {product.stock}</div>
                </div>

                <div className="text-xs font-mono text-cyan-400/60 mb-3">{product.category}</div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleViewProduct(product)}
                    className="flex-1 p-2 bg-cyan-400/10 hover:bg-cyan-400/20 border border-cyan-400/30 rounded text-cyan-400 transition-colors duration-200"
                    title="View Product Details"
                  >
                    <FiEye className="h-4 w-4 mx-auto" />
                  </button>
                  <button 
                    onClick={() => setEditingProduct(product)}
                    className="flex-1 p-2 bg-yellow-400/10 hover:bg-yellow-400/20 border border-yellow-400/30 rounded text-yellow-400 transition-colors duration-200"
                    title="Edit Product"
                  >
                    <FiEdit2 className="h-4 w-4 mx-auto" />
                  </button>
                  <button 
                    onClick={() => handleDeleteProduct(product.id)}
                    className="flex-1 p-2 bg-red-400/10 hover:bg-red-400/20 border border-red-400/30 rounded text-red-400 transition-colors duration-200"
                    title="Delete Product"
                  >
                    <FiTrash2 className="h-4 w-4 mx-auto" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Product Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-black/90 border border-cyan-400/50 rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-black text-cyan-400 font-mono mb-4">[ADD NEW PRODUCT]</h2>
              <AddProductForm 
                onSubmit={handleAddProduct}
                onCancel={() => setShowAddModal(false)}
              />
            </div>
          </div>
        )}

        {/* Edit Product Modal */}
        {editingProduct && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-black/90 border border-cyan-400/50 rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-black text-cyan-400 font-mono mb-4">[EDIT PRODUCT]</h2>
              <AddProductForm 
                product={editingProduct}
                onSubmit={handleEditProduct}
                onCancel={() => setEditingProduct(null)}
              />
            </div>
          </div>
        )}
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        style={{
          background: 'rgba(0, 0, 0, 0.9)',
          border: '1px solid rgba(34, 211, 238, 0.5)',
          borderRadius: '0.5rem',
          backdropFilter: 'blur(12px)',
        }}
      />
    </DashboardLayout>
  );
}

function AddProductForm({ 
  product, 
  onSubmit, 
  onCancel 
}: { 
  product?: Product | null; 
  onSubmit: (product: Partial<Product>) => void; 
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    description: product?.description || '',
    price: product?.price || 0,
    category: product?.category || 'Electronics',
    stock: product?.stock || 0,
    image: product?.image || '',
    status: product?.status || ('active' as const)
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        stock: product.stock,
        image: product.image,
        status: product.status
      });
    }
  }, [product]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-cyan-400 font-mono text-sm mb-2">Product Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="w-full p-3 bg-black/40 border border-cyan-400/30 rounded-lg text-cyan-300 focus:outline-none focus:border-cyan-400"
          required
        />
      </div>

      <div>
        <label className="block text-cyan-400 font-mono text-sm mb-2">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          className="w-full p-3 bg-black/40 border border-cyan-400/30 rounded-lg text-cyan-300 focus:outline-none focus:border-cyan-400 h-24"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-cyan-400 font-mono text-sm mb-2">Price</label>
          <input
            type="number"
            step="0.01"
            value={formData.price}
            onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
            className="w-full p-3 bg-black/40 border border-cyan-400/30 rounded-lg text-cyan-300 focus:outline-none focus:border-cyan-400"
            required
          />
        </div>
        <div>
          <label className="block text-cyan-400 font-mono text-sm mb-2">Stock</label>
          <input
            type="number"
            value={formData.stock}
            onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value)})}
            className="w-full p-3 bg-black/40 border border-cyan-400/30 rounded-lg text-cyan-300 focus:outline-none focus:border-cyan-400"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-cyan-400 font-mono text-sm mb-2">Category</label>
        <select
          value={formData.category}
          onChange={(e) => setFormData({...formData, category: e.target.value})}
          className="w-full p-3 bg-black/40 border border-cyan-400/30 rounded-lg text-cyan-300 focus:outline-none focus:border-cyan-400"
        >
          <option value="Electronics">Electronics</option>
          <option value="Displays">Displays</option>
          <option value="Audio">Audio</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      <div>
        <label className="block text-cyan-400 font-mono text-sm mb-2">Product Image</label>
        <ImageUpload
          value={formData.image}
          onChange={(value) => setFormData({...formData, image: value})}
          placeholder="Upload product image or enter URL"
        />
      </div>

      <div className="flex space-x-4">
        <button
          type="submit"
          className="flex-1 cyber-button px-4 py-3 bg-gradient-to-r from-green-500/20 to-green-400/20 hover:from-green-500/30 hover:to-green-400/30 border border-green-400/50 hover:border-green-400 rounded-xl text-green-400 font-black text-lg tracking-wider transition-all duration-300"
        >
          [{product ? 'UPDATE PRODUCT' : 'ADD PRODUCT'}]
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 cyber-button px-4 py-3 bg-gradient-to-r from-red-500/20 to-red-400/20 hover:from-red-500/30 hover:to-red-400/30 border border-red-400/50 hover:border-red-400 rounded-xl text-red-400 font-black text-lg tracking-wider transition-all duration-300"
        >
          [CANCEL]
        </button>
      </div>
    </form>
  );
}
