'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useI18n } from '@/contexts/I18nProvider';

export default function DashboardPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { t } = useI18n();
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
      }));
    };
    
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  // Stats simplificados sin traducciones por ahora
  const stats = [
    {
      title: "Total Users",
      value: '1,234',
      change: '+12%',
      color: 'cyan'
    },
    {
      title: "Total Sales",
      value: '$45,678',
      change: '+23%',
      color: 'green'
    },
    {
      title: "Total Orders",
      value: '892',
      change: '+8%',
      color: 'yellow'
    },
    {
      title: "Total Products",
      value: '456',
      change: '+5%',
      color: 'purple'
    }
  ];

  return (
    <DashboardLayout title="[DASHBOARD]" description="[SYSTEM OVERVIEW]">
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
            [DASHBOARD OVERVIEW]
          </h1>
          <p className="text-cyan-400/60 font-mono mt-2">Welcome back, {session?.user?.name || 'User'}</p>
        </div>

        {/* Time Display */}
        {isClient && (
          <div className="mb-8 p-4 bg-black/60 border border-cyan-400/30 rounded-xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-cyan-400 font-mono text-lg font-black">{currentTime}</div>
                <div className="text-cyan-400/60 text-xs font-mono">{new Date().toLocaleDateString()}</div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-cyan-400/60 font-mono text-sm">SYSTEM TIME</span>
              </div>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 bg-${stat.color}-500/20 rounded-lg`}>
                  <div className={`h-6 w-6 bg-${stat.color}-400 rounded`}></div>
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

        {/* Quick Actions */}
        <div className="mt-8 bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
          <h2 className="text-xl font-black text-cyan-400 font-mono mb-4">[QUICK ACTIONS]</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="cyber-button flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-cyan-500/20 to-cyan-400/20 hover:from-cyan-500/30 hover:to-cyan-400/30 border border-cyan-400/50 hover:border-cyan-400 rounded-xl text-cyan-400 font-black text-lg tracking-wider transition-all duration-300">
              <span>[SETTINGS]</span>
            </button>
            <button className="cyber-button flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-green-500/20 to-green-400/20 hover:from-green-500/30 hover:to-green-400/30 border border-green-400/50 hover:border-green-400 rounded-xl text-green-400 font-black text-lg tracking-wider transition-all duration-300">
              <span>[DATABASE]</span>
            </button>
            <button className="cyber-button flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-500/20 to-purple-400/20 hover:from-purple-500/30 hover:to-purple-400/30 border border-purple-400/50 hover:border-purple-400 rounded-xl text-purple-400 font-black text-lg tracking-wider transition-all duration-300">
              <span>[SECURITY]</span>
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
