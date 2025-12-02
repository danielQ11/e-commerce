'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useI18n } from '@/contexts/I18nProvider';
import { FiServer, FiActivity, FiWifi, FiHardDrive, FiCpu, FiShield, FiRefreshCw, FiPower } from 'react-icons/fi';

export default function ServerPage() {
  const { t } = useI18n();
  const [isClient, setIsClient] = useState(false);
  const [serverStatus, setServerStatus] = useState({
    status: 'online',
    uptime: '24h 15m',
    cpu: 25,
    memory: 68,
    disk: 45,
    network: 85,
    connections: 234,
    requests: 15234
  });

  useEffect(() => {
    setIsClient(true);
    // Simulate server monitoring
    const interval = setInterval(() => {
      setServerStatus(prev => ({
        ...prev,
        cpu: Math.floor(Math.random() * 30) + 15,
        memory: Math.floor(Math.random() * 20) + 60,
        network: Math.floor(Math.random() * 40) + 60,
        connections: Math.floor(Math.random() * 100) + 200,
        requests: prev.requests + Math.floor(Math.random() * 10)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleRestart = () => {
    setServerStatus(prev => ({ ...prev, status: 'restarting' }));
    setTimeout(() => {
      setServerStatus(prev => ({ ...prev, status: 'online' }));
    }, 5000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'green';
      case 'restarting': return 'yellow';
      case 'offline': return 'red';
      default: return 'gray';
    }
  };

  return (
    <DashboardLayout title="[SERVER]" description="[SERVER MANAGEMENT]">
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
            [SERVER CONTROL]
          </h1>
          <p className="text-cyan-400/60 font-mono mt-2">Manage and monitor your server infrastructure</p>
        </div>

        {/* Server Status Card */}
        <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className={`p-3 bg-${getStatusColor(serverStatus.status)}-500/20 rounded-lg`}>
                <FiServer className={`h-8 w-8 text-${getStatusColor(serverStatus.status)}-400`} />
              </div>
              <div>
                <div className="text-2xl font-black text-cyan-400 font-mono">MAIN SERVER</div>
                <div className="text-cyan-400/60 font-mono">Status: {serverStatus.status.toUpperCase()}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-cyan-300 font-mono">{serverStatus.uptime}</div>
              <div className="text-cyan-400/60 text-sm font-mono">Uptime</div>
            </div>
          </div>

          {/* Server Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-lg font-black text-cyan-400 font-mono">{serverStatus.cpu}%</div>
              <div className="text-cyan-400/60 text-sm font-mono">CPU</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-black text-cyan-400 font-mono">{serverStatus.memory}%</div>
              <div className="text-cyan-400/60 text-sm font-mono">Memory</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-black text-cyan-400 font-mono">{serverStatus.disk}%</div>
              <div className="text-cyan-400/60 text-sm font-mono">Disk</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-black text-cyan-400 font-mono">{serverStatus.network}%</div>
              <div className="text-cyan-400/60 text-sm font-mono">Network</div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[PERFORMANCE]</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-cyan-400/60 font-mono text-sm">CPU Usage</span>
                  <span className="text-cyan-300 font-mono text-sm">{serverStatus.cpu}%</span>
                </div>
                <div className="w-full bg-black/40 rounded-full h-2">
                  <div 
                    className="bg-green-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${serverStatus.cpu}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-cyan-400/60 font-mono text-sm">Memory Usage</span>
                  <span className="text-cyan-300 font-mono text-sm">{serverStatus.memory}%</span>
                </div>
                <div className="w-full bg-black/40 rounded-full h-2">
                  <div 
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${serverStatus.memory}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-cyan-400/60 font-mono text-sm">Network Load</span>
                  <span className="text-cyan-300 font-mono text-sm">{serverStatus.network}%</span>
                </div>
                <div className="w-full bg-black/40 rounded-full h-2">
                  <div 
                    className="bg-cyan-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${serverStatus.network}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[TRAFFIC]</h2>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-cyan-400/60 font-mono">Active Connections</span>
                <span className="text-cyan-300 font-mono">{serverStatus.connections}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-400/60 font-mono">Total Requests</span>
                <span className="text-cyan-300 font-mono">{serverStatus.requests.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-400/60 font-mono">Request Rate</span>
                <span className="text-cyan-300 font-mono">234 req/min</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan-400/60 font-mono">Response Time</span>
                <span className="text-cyan-300 font-mono">45ms</span>
              </div>
            </div>
          </div>
        </div>

        {/* Server Controls */}
        <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
          <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[SERVER CONTROLS]</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button 
              onClick={handleRestart}
              className="cyber-button flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-yellow-500/20 to-yellow-400/20 hover:from-yellow-500/30 hover:to-yellow-400/30 border border-yellow-400/50 hover:border-yellow-400 rounded-xl text-yellow-400 font-black text-lg tracking-wider transition-all duration-300"
            >
              <FiRefreshCw className="h-5 w-5" />
              <span>[RESTART SERVER]</span>
            </button>
            <button className="cyber-button flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-cyan-500/20 to-cyan-400/20 hover:from-cyan-500/30 hover:to-cyan-400/30 border border-cyan-400/50 hover:border-cyan-400 rounded-xl text-cyan-400 font-black text-lg tracking-wider transition-all duration-300">
              <FiShield className="h-5 w-5" />
              <span>[SECURITY SCAN]</span>
            </button>
            <button className="cyber-button flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-red-500/20 to-red-400/20 hover:from-red-500/30 hover:to-red-400/30 border border-red-400/50 hover:border-red-400 rounded-xl text-red-400 font-black text-lg tracking-wider transition-all duration-300">
              <FiPower className="h-5 w-5" />
              <span>[SHUTDOWN SERVER]</span>
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
