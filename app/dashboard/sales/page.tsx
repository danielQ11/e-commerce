'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useI18n } from '@/contexts/I18nProvider';
import { FiShoppingBag, FiTrendingUp, FiDollarSign, FiPackage, FiCalendar } from 'react-icons/fi';

export default function SalesPage() {
  const { t } = useI18n();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const salesData = [
    {
      id: '#1234',
      customer: 'John Doe',
      product: 'Cyber Keyboard',
      amount: '$299.99',
      status: 'completed',
      date: '2024-01-15'
    },
    {
      id: '#1235',
      customer: 'Jane Smith',
      product: 'Neon Mouse',
      amount: '$89.99',
      status: 'pending',
      date: '2024-01-15'
    },
    {
      id: '#1236',
      customer: 'Bob Johnson',
      product: 'LED Monitor',
      amount: '$599.99',
      status: 'completed',
      date: '2024-01-14'
    }
  ];

  const stats = [
    {
      title: 'Total Sales',
      value: '$45,678',
      change: '+23%',
      icon: FiDollarSign,
      color: 'green'
    },
    {
      title: 'Orders Today',
      value: '47',
      change: '+12%',
      icon: FiShoppingBag,
      color: 'cyan'
    },
    {
      title: 'Avg Order Value',
      value: '$156.78',
      change: '+5%',
      icon: FiTrendingUp,
      color: 'purple'
    },
    {
      title: 'Products Sold',
      value: '892',
      change: '+18%',
      icon: FiPackage,
      color: 'yellow'
    }
  ];

  return (
    <DashboardLayout title="[SALES]" description="[SALES OVERVIEW]">
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
            [SALES DASHBOARD]
          </h1>
          <p className="text-cyan-400/60 font-mono mt-2">Monitor your sales performance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 bg-${stat.color}-500/20 rounded-lg`}>
                  <stat.icon className={`h-6 w-6 text-${stat.color}-400`} />
                </div>
                <div className="text-sm font-mono text-green-400">
                  {stat.change}
                </div>
              </div>
              <div className="text-2xl font-black text-cyan-400 font-mono">{stat.value}</div>
              <div className="text-cyan-400/60 text-sm font-mono mt-1">{stat.title}</div>
            </div>
          ))}
        </div>

        {/* Sales Table */}
        <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
          <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[RECENT SALES]</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-cyan-300">
              <thead>
                <tr className="border-b border-cyan-400/30">
                  <th className="text-left p-3 font-mono text-cyan-400">ORDER ID</th>
                  <th className="text-left p-3 font-mono text-cyan-400">CUSTOMER</th>
                  <th className="text-left p-3 font-mono text-cyan-400">PRODUCT</th>
                  <th className="text-left p-3 font-mono text-cyan-400">AMOUNT</th>
                  <th className="text-left p-3 font-mono text-cyan-400">STATUS</th>
                  <th className="text-left p-3 font-mono text-cyan-400">DATE</th>
                </tr>
              </thead>
              <tbody>
                {salesData.map((sale, index) => (
                  <tr key={index} className="border-b border-cyan-400/20 hover:bg-cyan-400/5 transition-colors">
                    <td className="p-3 font-mono">{sale.id}</td>
                    <td className="p-3 font-mono">{sale.customer}</td>
                    <td className="p-3 font-mono">{sale.product}</td>
                    <td className="p-3 font-mono text-green-400">{sale.amount}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs font-mono ${
                        sale.status === 'completed' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {sale.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-cyan-400/60">{sale.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
