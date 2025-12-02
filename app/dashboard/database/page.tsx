'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useI18n } from '@/contexts/I18nProvider';
import { FiDatabase, FiHardDrive, FiActivity, FiCheck, FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';

export default function DatabasePage() {
  const { t } = useI18n();
  const [isClient, setIsClient] = useState(false);
  const [dbStats, setDbStats] = useState({
    totalProducts: 0,
    totalUsers: 0,
    totalOrders: 0,
    storageUsed: '0 MB',
    lastBackup: 'Never',
    status: 'online'
  });

  useEffect(() => {
    setIsClient(true);
    // Simulate database stats
    setDbStats({
      totalProducts: 456,
      totalUsers: 1234,
      totalOrders: 892,
      storageUsed: '2.3 GB',
      lastBackup: '2024-01-15 14:30:00',
      status: 'online'
    });
  }, []);

  const handleBackup = () => {
    setDbStats(prev => ({
      ...prev,
      lastBackup: new Date().toLocaleString()
    }));
  };

  return (
    <DashboardLayout title="[DATABASE]" description="[DATABASE MANAGEMENT]">
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
            [DATABASE CONTROL]
          </h1>
          <p className="text-cyan-400/60 font-mono mt-2">Monitor and manage your database</p>
        </div>

        {/* Database Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-red-500/20 rounded-lg">
                <FiDatabase className="h-6 w-6 text-red-400" />
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs font-mono text-green-400">ONLINE</span>
              </div>
            </div>
            <div className="text-2xl font-black text-cyan-400 font-mono">{dbStats.totalProducts}</div>
            <div className="text-cyan-400/60 text-sm font-mono mt-1">Total Products</div>
          </div>

          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-cyan-500/20 rounded-lg">
                <FiHardDrive className="h-6 w-6 text-cyan-400" />
              </div>
              <div className="text-sm font-mono text-green-400">+12%</div>
            </div>
            <div className="text-2xl font-black text-cyan-400 font-mono">{dbStats.totalUsers}</div>
            <div className="text-cyan-400/60 text-sm font-mono mt-1">Total Users</div>
          </div>

          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-500/20 rounded-lg">
                <FiActivity className="h-6 w-6 text-purple-400" />
              </div>
              <div className="text-sm font-mono text-green-400">+8%</div>
            </div>
            <div className="text-2xl font-black text-cyan-400 font-mono">{dbStats.totalOrders}</div>
            <div className="text-cyan-400/60 text-sm font-mono mt-1">Total Orders</div>
          </div>

          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-500/20 rounded-lg">
                <FiHardDrive className="h-6 w-6 text-yellow-400" />
              </div>
              <div className="text-sm font-mono text-yellow-400">78%</div>
            </div>
            <div className="text-2xl font-black text-cyan-400 font-mono">{dbStats.storageUsed}</div>
            <div className="text-cyan-400/60 text-sm font-mono mt-1">Storage Used</div>
          </div>
        </div>

        {/* Database Operations */}
        <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl mb-8">
          <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[DATABASE OPERATIONS]</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button 
              onClick={handleBackup}
              className="cyber-button flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-green-500/20 to-green-400/20 hover:from-green-500/30 hover:to-green-400/30 border border-green-400/50 hover:border-green-400 rounded-xl text-green-400 font-black text-lg tracking-wider transition-all duration-300"
            >
              <FiRefreshCw className="h-5 w-5" />
              <span>[BACKUP DATABASE]</span>
            </button>
            <button className="cyber-button flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-cyan-500/20 to-cyan-400/20 hover:from-cyan-500/30 hover:to-cyan-400/30 border border-cyan-400/50 hover:border-cyan-400 rounded-xl text-cyan-400 font-black text-lg tracking-wider transition-all duration-300">
              <FiDatabase className="h-5 w-5" />
              <span>[OPTIMIZE TABLES]</span>
            </button>
            <button className="cyber-button flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-500/20 to-purple-400/20 hover:from-purple-500/30 hover:to-purple-400/30 border border-purple-400/50 hover:border-purple-400 rounded-xl text-purple-400 font-black text-lg tracking-wider transition-all duration-300">
              <FiActivity className="h-5 w-5" />
              <span>[VIEW LOGS]</span>
            </button>
          </div>
        </div>

        {/* Last Backup Info */}
        <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
          <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[BACKUP STATUS]</h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FiCheck className="h-6 w-6 text-green-400" />
              <div>
                <div className="text-cyan-300 font-mono">Last backup completed successfully</div>
                <div className="text-cyan-400/60 text-sm font-mono">{dbStats.lastBackup}</div>
              </div>
            </div>
            <div className="text-sm font-mono text-green-400">SYSTEM HEALTH: GOOD</div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
