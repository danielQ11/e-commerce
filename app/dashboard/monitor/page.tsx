'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useI18n } from '@/contexts/I18nProvider';
import { FiMonitor, FiActivity, FiCpu, FiWifi, FiHardDrive, FiZap } from 'react-icons/fi';

export default function MonitorPage() {
  const { t } = useI18n();
  const [isClient, setIsClient] = useState(false);
  const [systemStats, setSystemStats] = useState({
    cpu: 0,
    memory: 0,
    disk: 0,
    network: 0,
    uptime: '0h 0m',
    processes: 0
  });

  useEffect(() => {
    setIsClient(true);
    // Simulate system monitoring
    const interval = setInterval(() => {
      setSystemStats({
        cpu: Math.floor(Math.random() * 30) + 20,
        memory: Math.floor(Math.random() * 40) + 40,
        disk: 65,
        network: Math.floor(Math.random() * 100),
        uptime: '24h 15m',
        processes: Math.floor(Math.random() * 50) + 100
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (value: number) => {
    if (value < 50) return 'green';
    if (value < 80) return 'yellow';
    return 'red';
  };

  return (
    <DashboardLayout title="[MONITOR]" description="[SYSTEM MONITORING]">
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
            [SYSTEM MONITOR]
          </h1>
          <p className="text-cyan-400/60 font-mono mt-2">Real-time system performance monitoring</p>
        </div>

        {/* System Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-500/20 rounded-lg">
                <FiCpu className="h-6 w-6 text-green-400" />
              </div>
              <div className="text-sm font-mono text-green-400">NORMAL</div>
            </div>
            <div className="text-2xl font-black text-cyan-400 font-mono">{systemStats.cpu}%</div>
            <div className="text-cyan-400/60 text-sm font-mono mt-1">CPU Usage</div>
            <div className="w-full bg-black/40 rounded-full h-2 mt-3">
              <div 
                className={`bg-${getStatusColor(systemStats.cpu)}-400 h-2 rounded-full transition-all duration-500`}
                style={{ width: `${systemStats.cpu}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-500/20 rounded-lg">
                <FiHardDrive className="h-6 w-6 text-purple-400" />
              </div>
              <div className="text-sm font-mono text-yellow-400">MODERATE</div>
            </div>
            <div className="text-2xl font-black text-cyan-400 font-mono">{systemStats.memory}%</div>
            <div className="text-cyan-400/60 text-sm font-mono mt-1">Memory Usage</div>
            <div className="w-full bg-black/40 rounded-full h-2 mt-3">
              <div 
                className={`bg-${getStatusColor(systemStats.memory)}-400 h-2 rounded-full transition-all duration-500`}
                style={{ width: `${systemStats.memory}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-cyan-500/20 rounded-lg">
                <FiWifi className="h-6 w-6 text-cyan-400" />
              </div>
              <div className="text-sm font-mono text-green-400">ACTIVE</div>
            </div>
            <div className="text-2xl font-black text-cyan-400 font-mono">{systemStats.network}%</div>
            <div className="text-cyan-400/60 text-sm font-mono mt-1">Network Traffic</div>
            <div className="w-full bg-black/40 rounded-full h-2 mt-3">
              <div 
                className={`bg-${getStatusColor(systemStats.network)}-400 h-2 rounded-full transition-all duration-500`}
                style={{ width: `${systemStats.network}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* System Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[SYSTEM INFO]</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-cyan-400/60 font-mono">Uptime</span>
                <span className="text-cyan-300 font-mono">{systemStats.uptime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-400/60 font-mono">Processes</span>
                <span className="text-cyan-300 font-mono">{systemStats.processes}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-400/60 font-mono">Disk Usage</span>
                <span className="text-cyan-300 font-mono">{systemStats.disk}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-400/60 font-mono">System Load</span>
                <span className="text-cyan-300 font-mono">0.45</span>
              </div>
            </div>
          </div>

          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[PERFORMANCE METRICS]</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-cyan-400/60 font-mono">Response Time</span>
                <span className="text-cyan-300 font-mono">45ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-400/60 font-mono">Throughput</span>
                <span className="text-cyan-300 font-mono">1.2k req/s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-400/60 font-mono">Error Rate</span>
                <span className="text-cyan-300 font-mono">0.02%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-400/60 font-mono">Cache Hit Rate</span>
                <span className="text-cyan-300 font-mono">94.5%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Activity Feed */}
        <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
          <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[LIVE ACTIVITY]</h2>
          <div className="space-y-2">
            <div className="flex items-center space-x-3 p-2 bg-cyan-400/5 rounded">
              <FiActivity className="h-4 w-4 text-cyan-400" />
              <span className="text-cyan-300 font-mono text-sm">System check completed</span>
              <span className="text-cyan-400/60 font-mono text-xs ml-auto">just now</span>
            </div>
            <div className="flex items-center space-x-3 p-2 bg-green-400/5 rounded">
              <FiZap className="h-4 w-4 text-green-400" />
              <span className="text-cyan-300 font-mono text-sm">Database optimized</span>
              <span className="text-cyan-400/60 font-mono text-xs ml-auto">2 min ago</span>
            </div>
            <div className="flex items-center space-x-3 p-2 bg-yellow-400/5 rounded">
              <FiMonitor className="h-4 w-4 text-yellow-400" />
              <span className="text-cyan-300 font-mono text-sm">Memory usage warning</span>
              <span className="text-cyan-400/60 font-mono text-xs ml-auto">5 min ago</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
