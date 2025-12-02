'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useI18n } from '@/contexts/I18nProvider';
import { FiTrendingUp, FiUsers, FiShoppingBag, FiDollarSign, FiActivity } from 'react-icons/fi';

export default function AnalyticsPage() {
  const { t } = useI18n();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const analyticsData = [
    {
      metric: 'Revenue Growth',
      value: '23.5%',
      change: '+5.2%',
      trend: 'up',
      icon: FiTrendingUp,
      color: 'green'
    },
    {
      metric: 'User Engagement',
      value: '78.9%',
      change: '+12.3%',
      trend: 'up',
      icon: FiUsers,
      color: 'cyan'
    },
    {
      metric: 'Conversion Rate',
      value: '4.2%',
      change: '-0.8%',
      trend: 'down',
      icon: FiShoppingBag,
      color: 'purple'
    },
    {
      metric: 'Avg Order Value',
      value: '$156.78',
      change: '+8.4%',
      trend: 'up',
      icon: FiDollarSign,
      color: 'yellow'
    }
  ];

  const chartData = [
    { month: 'Jan', sales: 45000, users: 1200 },
    { month: 'Feb', sales: 52000, users: 1450 },
    { month: 'Mar', sales: 48000, users: 1380 },
    { month: 'Apr', sales: 61000, users: 1620 },
    { month: 'May', sales: 58000, users: 1580 },
    { month: 'Jun', sales: 67000, users: 1750 }
  ];

  return (
    <DashboardLayout title="[ANALYTICS]" description="[DATA ANALYTICS]">
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
            [ANALYTICS DASHBOARD]
          </h1>
          <p className="text-cyan-400/60 font-mono mt-2">Deep insights into your business metrics</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {analyticsData.map((metric, index) => (
            <div key={index} className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 bg-${metric.color}-500/20 rounded-lg`}>
                  <metric.icon className={`h-6 w-6 text-${metric.color}-400`} />
                </div>
                <div className={`text-sm font-mono ${
                  metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {metric.change}
                </div>
              </div>
              <div className="text-2xl font-black text-cyan-400 font-mono">{metric.value}</div>
              <div className="text-cyan-400/60 text-sm font-mono mt-1">{metric.metric}</div>
            </div>
          ))}
        </div>

        {/* Revenue Chart */}
        <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl mb-8">
          <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[REVENUE OVERVIEW]</h2>
          <div className="h-64 flex items-end justify-between space-x-2">
            {chartData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-gradient-to-t from-cyan-500 to-cyan-400 rounded-t-lg relative"
                  style={{ height: `${(data.sales / 67000) * 100}%` }}
                >
                  <div className="absolute -top-6 left-0 right-0 text-center text-xs font-mono text-cyan-400">
                    ${(data.sales / 1000).toFixed(0)}k
                  </div>
                </div>
                <div className="text-xs font-mono text-cyan-400/60 mt-2">{data.month}</div>
              </div>
            ))}
          </div>
        </div>

        {/* User Growth Chart */}
        <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
          <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[USER GROWTH]</h2>
          <div className="h-64 flex items-end justify-between space-x-2">
            {chartData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-gradient-to-t from-purple-500 to-purple-400 rounded-t-lg relative"
                  style={{ height: `${(data.users / 1750) * 100}%` }}
                >
                  <div className="absolute -top-6 left-0 right-0 text-center text-xs font-mono text-purple-400">
                    {data.users}
                  </div>
                </div>
                <div className="text-xs font-mono text-cyan-400/60 mt-2">{data.month}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
