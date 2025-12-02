'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useI18n } from '@/contexts/I18nProvider';
import { FiUsers, FiMail, FiPhone, FiMapPin, FiCalendar, FiShoppingBag } from 'react-icons/fi';

export default function CustomersPage() {
  const { t } = useI18n();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const customersData = [
    {
      id: '001',
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1 234-567-8900',
      location: 'New York, USA',
      joinDate: '2024-01-15',
      totalOrders: 12,
      totalSpent: '$1,234.56',
      status: 'active'
    },
    {
      id: '002',
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+1 234-567-8901',
      location: 'Los Angeles, USA',
      joinDate: '2024-01-10',
      totalOrders: 8,
      totalSpent: '$890.12',
      status: 'active'
    },
    {
      id: '003',
      name: 'Bob Johnson',
      email: 'bob@example.com',
      phone: '+1 234-567-8902',
      location: 'Chicago, USA',
      joinDate: '2024-01-05',
      totalOrders: 15,
      totalSpent: '$2,345.78',
      status: 'vip'
    }
  ];

  const stats = [
    {
      title: 'Total Customers',
      value: '1,234',
      change: '+23%',
      icon: FiUsers,
      color: 'cyan'
    },
    {
      title: 'New This Month',
      value: '89',
      change: '+12%',
      icon: FiCalendar,
      color: 'green'
    },
    {
      title: 'Active Customers',
      value: '892',
      change: '+5%',
      icon: FiShoppingBag,
      color: 'purple'
    },
    {
      title: 'VIP Customers',
      value: '45',
      change: '+8%',
      icon: FiMail,
      color: 'yellow'
    }
  ];

  return (
    <DashboardLayout title="[CUSTOMERS]" description="[CUSTOMER MANAGEMENT]">
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
            [CUSTOMER DATABASE]
          </h1>
          <p className="text-cyan-400/60 font-mono mt-2">Manage your customer relationships</p>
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

        {/* Customers Table */}
        <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
          <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[CUSTOMER LIST]</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-cyan-300">
              <thead>
                <tr className="border-b border-cyan-400/30">
                  <th className="text-left p-3 font-mono text-cyan-400">ID</th>
                  <th className="text-left p-3 font-mono text-cyan-400">NAME</th>
                  <th className="text-left p-3 font-mono text-cyan-400">EMAIL</th>
                  <th className="text-left p-3 font-mono text-cyan-400">LOCATION</th>
                  <th className="text-left p-3 font-mono text-cyan-400">ORDERS</th>
                  <th className="text-left p-3 font-mono text-cyan-400">TOTAL SPENT</th>
                  <th className="text-left p-3 font-mono text-cyan-400">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {customersData.map((customer, index) => (
                  <tr key={index} className="border-b border-cyan-400/20 hover:bg-cyan-400/5 transition-colors">
                    <td className="p-3 font-mono">{customer.id}</td>
                    <td className="p-3 font-mono">{customer.name}</td>
                    <td className="p-3 font-mono text-cyan-400/60">{customer.email}</td>
                    <td className="p-3 font-mono text-cyan-400/60">{customer.location}</td>
                    <td className="p-3 font-mono">{customer.totalOrders}</td>
                    <td className="p-3 font-mono text-green-400">{customer.totalSpent}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs font-mono ${
                        customer.status === 'vip' 
                          ? 'bg-yellow-500/20 text-yellow-400' 
                          : 'bg-green-500/20 text-green-400'
                      }`}>
                        {customer.status.toUpperCase()}
                      </span>
                    </td>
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
