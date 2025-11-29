'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { 
  FiTrendingUp, 
  FiShoppingCart, 
  FiUsers, 
  FiDollarSign,
  FiPackage,
  FiArrowUp,
  FiArrowDown
} from 'react-icons/fi';
import { motion } from 'framer-motion';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.5,
      ease: "easeOut" as const
    } 
  }
};

// Datos de ejemplo para las gráficas
const salesData = [
  { month: 'Ene', ventas: 4000, productos: 24 },
  { month: 'Feb', ventas: 3000, productos: 18 },
  { month: 'Mar', ventas: 5000, productos: 29 },
  { month: 'Abr', ventas: 2780, productos: 15 },
  { month: 'May', ventas: 6890, productos: 38 },
  { month: 'Jun', ventas: 7390, productos: 42 },
];

const categoryData = [
  { name: 'Electrónica', value: 400, color: '#6366f1' },
  { name: 'Ropa', value: 300, color: '#8b5cf6' },
  { name: 'Hogar', value: 300, color: '#ec4899' },
  { name: 'Deportes', value: 200, color: '#f59e0b' },
];

const topProducts = [
  { name: 'Laptop Pro', ventas: 245, crecimiento: 12 },
  { name: 'iPhone 14', ventas: 189, crecimiento: -5 },
  { name: 'Zapatillas Nike', ventas: 156, crecimiento: 8 },
  { name: 'Smart TV', ventas: 134, crecimiento: 15 },
  { name: 'Auriculares', ventas: 98, crecimiento: -2 },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('7d');

  const stats = [
    {
      title: 'Ventas Totales',
      value: '$28,450',
      change: '+12.5%',
      trend: 'up',
      icon: FiDollarSign,
      color: 'green'
    },
    {
      title: 'Órdenes',
      value: '1,234',
      change: '+8.2%',
      trend: 'up',
      icon: FiShoppingCart,
      color: 'blue'
    },
    {
      title: 'Clientes',
      value: '892',
      change: '+15.3%',
      trend: 'up',
      icon: FiUsers,
      color: 'purple'
    },
    {
      title: 'Productos Vendidos',
      value: '3,456',
      change: '-2.4%',
      trend: 'down',
      icon: FiPackage,
      color: 'yellow'
    },
  ];

  return (
    <DashboardLayout 
      title="Estadísticas" 
      description="Analiza el rendimiento de tu tienda con métricas detalladas"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Time Range Selector */}
        <div className="flex justify-end mb-8">
          <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1">
            {['7d', '30d', '90d', '1y'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`
                  px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200
                  ${timeRange === range 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                {range === '7d' ? '7 días' : range === '30d' ? '30 días' : range === '90d' ? '90 días' : '1 año'}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              variants={item}
              className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-300"
            >
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center">
                  <div className={`flex-shrink-0 bg-${stat.color}-100 rounded-lg p-3`}>
                    <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      {stat.title}
                    </dt>
                    <dd className="flex items-baseline">
                      <div className="text-2xl font-semibold text-gray-900">
                        {stat.value}
                      </div>
                      <div className={`
                        ml-2 flex items-baseline text-sm font-semibold
                        ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}
                      `}>
                        {stat.trend === 'up' ? <FiArrowUp className="h-4 w-4 mr-1" /> : <FiArrowDown className="h-4 w-4 mr-1" />}
                        {stat.change}
                      </div>
                    </dd>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Sales Chart */}
          <motion.div 
            variants={item}
            initial="hidden"
            animate="show"
            className="bg-white shadow rounded-lg p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-medium text-gray-900">Ventas Mensuales</h3>
              <FiTrendingUp className="h-5 w-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="ventas" stroke="#6366f1" strokeWidth={2} />
                <Line type="monotone" dataKey="productos" stroke="#8b5cf6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Category Chart */}
          <motion.div 
            variants={item}
            initial="hidden"
            animate="show"
            className="bg-white shadow rounded-lg p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-medium text-gray-900">Ventas por Categoría</h3>
              <FiPackage className="h-5 w-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }: { name: string; percent: number }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Top Products Table */}
        <motion.div 
          variants={item}
          initial="hidden"
          animate="show"
          className="bg-white shadow rounded-lg"
        >
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Productos Más Vendidos</h3>
          </div>
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Producto
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ventas
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Crecimiento
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {topProducts.map((product, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {product.ventas}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`
                        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${product.crecimiento > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
                      `}>
                        {product.crecimiento > 0 ? '+' : ''}{product.crecimiento}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
