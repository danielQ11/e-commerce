'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useI18n } from '@/contexts/I18nProvider';
import { 
  FiHome, 
  FiPackage, 
  FiSettings, 
  FiLogOut,
  FiShoppingBag,
  FiTrendingUp,
  FiUsers,
  FiMenu,
  FiX,
  FiActivity,
  FiZap,
  FiShield,
  FiCpu,
  FiDatabase,
  FiMonitor,
  FiServer,
  FiWifi,
  FiBattery,
  FiHardDrive,
  FiTerminal,
  FiCode,
  FiGitBranch,
  FiLayers,
  FiCommand,
  FiAperture,
  FiHexagon
} from 'react-icons/fi';
import { useState, useEffect } from 'react';

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  description?: string;
}

export default function DashboardLayout({ children, title, description }: DashboardLayoutProps) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [particles, setParticles] = useState<Array<{
    width: number;
    height: number;
    top: number;
    left: number;
    animation: string;
    animationDelay: string;
    opacity: number;
    backgroundColor: string;
    boxShadow: string;
  }>>([]);
  
  const { t } = useI18n();
  
  const navigation = [
    { name: t('navigation.home'), href: '/dashboard', icon: FiHome, color: 'cyan' },
    { name: t('navigation.products'), href: '/dashboard/products', icon: FiPackage, color: 'pink' },
    { name: t('navigation.sales'), href: '/dashboard/sales', icon: FiShoppingBag, color: 'yellow' },
    { name: t('navigation.analytics'), href: '/dashboard/analytics', icon: FiTrendingUp, color: 'green' },
    { name: t('navigation.customers'), href: '/dashboard/customers', icon: FiUsers, color: 'purple' },
    { name: t('navigation.settings'), href: '/dashboard/settings', icon: FiSettings, color: 'orange' },
  ];

  const secondaryNavigation = [
    { name: t('navigation.database'), href: '/dashboard/database', icon: FiDatabase, color: 'red' },
    { name: t('navigation.monitor'), href: '/dashboard/monitor', icon: FiMonitor, color: 'indigo' },
    { name: t('navigation.server'), href: '/dashboard/server', icon: FiServer, color: 'teal' },
    { name: t('navigation.terminal'), href: '/dashboard/terminal', icon: FiTerminal, color: 'lime' },
  ];

  useEffect(() => {
    setIsClient(true);
    setCurrentTime(new Date()); // Inicializar tiempo solo en cliente
    
    // Generar partículas consistentes solo en el cliente
    const generatedParticles = [...Array(20)].map((_, i) => {
      const seed = i; // Usar el índice como semilla para consistencia
      const random = (min: number, max: number) => {
        const x = Math.sin(seed) * 10000;
        return min + (x - Math.floor(x)) * (max - min);
      };
      
      const colors = ['#00ffff', '#ff00ff', '#ffff00', '#00ff00', '#ff6600'];
      const colorIndex = Math.floor(random(0, 5));
      
      return {
        width: random(1, 4),
        height: random(1, 4),
        top: random(0, 100),
        left: random(0, 100),
        animation: `cyberFloat ${random(15, 35)}s linear infinite`,
        animationDelay: `${random(0, 5)}s`,
        opacity: random(0.1, 0.7),
        backgroundColor: colors[colorIndex],
        boxShadow: `0 0 8px ${colors[colorIndex]}`,
      };
    });
    
    setParticles(generatedParticles);
    
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  const handleSignOut = () => {
    signOut({ callbackUrl: '/' });
  };

  const formatTime = (date: Date | null) => {
    if (!date) return '--:--:--';
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  const formatDate = (date: Date | null) => {
    if (!date) return 'LOADING...';
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex flex-col">
      {/* Fondo con grid cyberpunk */}
      <div className="fixed inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>
      
      {/* Partículas de fondo - Solo renderizar en el cliente */}
      {isClient && (
        <div className="fixed inset-0 pointer-events-none">
          {particles.map((particle, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${particle.width}px`,
                height: `${particle.height}px`,
                top: `${particle.top}%`,
                left: `${particle.left}%`,
                animation: particle.animation,
                animationDelay: particle.animationDelay,
                opacity: particle.opacity,
                backgroundColor: particle.backgroundColor,
                boxShadow: particle.boxShadow,
              }}
            />
          ))}
        </div>
      )}

      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="relative overflow-hidden transition-all duration-300 p-3 bg-black/80 backdrop-blur-xl border-2 border-cyan-400/50 rounded-xl text-cyan-400 hover:transform hover:translateY(-2px) hover:scale-1.05 hover:shadow-[0_10px_30px_rgba(255,0,255,0.5)]"
          style={{
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <span style={{
            position: 'absolute',
            top: 0,
            left: '-100%',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
            transition: 'left 0.5s ease'
          }}></span>
          {sidebarOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1">
        {/* Sidebar Cyberpunk Mejorado */}
        <div className={`hidden lg:block lg:fixed lg:inset-y-0 lg:left-0 lg:z-10 lg:w-72 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`} style={{
          background: 'linear-gradient(135deg, rgba(0,0,0,0.95) 0%, rgba(0,255,255,0.1) 50%, rgba(0,0,0,0.95) 100%)',
          backdropFilter: 'blur(20px)',
          borderRight: '2px solid rgba(0, 255, 255, 0.3)',
          zIndex: 20
        }}>
          <div className="flex flex-col h-full">
              {/* Main Navigation */}
              <nav className="flex-1 p-4 space-y-2">
                <div className="text-cyan-400/60 text-xs font-mono mb-3 px-2">[MAIN MENU]</div>
              {navigation.map((item: any) => {
                const isActive = pathname === item.href;
                const colorClasses = {
                  cyan: 'text-cyan-400 border-cyan-400/50 hover:border-cyan-400',
                  pink: 'text-pink-400 border-pink-400/50 hover:border-pink-400',
                  yellow: 'text-yellow-400 border-yellow-400/50 hover:border-yellow-400',
                  green: 'text-green-400 border-green-400/50 hover:border-green-400',
                  purple: 'text-purple-400 border-purple-400/50 hover:border-purple-400',
                  orange: 'text-orange-400 border-orange-400/50 hover:border-orange-400',
                };

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative overflow-hidden transition-all duration-300 flex items-center space-x-3 px-4 py-3 rounded-xl border-2 ${
                      isActive 
                        ? `${colorClasses[item.color as keyof typeof colorClasses]} bg-current/10` 
                        : `${colorClasses[item.color as keyof typeof colorClasses]} border-transparent`
                    }`}
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateX(5px) scale(1.05)';
                      e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 255, 255, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateX(0) scale(1)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <span style={{
                      position: 'absolute',
                      top: 0,
                      left: '-100%',
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                      transition: 'left 0.5s ease'
                    }}></span>
                    <item.icon className={`h-5 w-5 ${isActive ? 'animate-pulse' : ''}`} />
                    <span className="font-black font-mono tracking-wider">{item.name}</span>
                    {isActive && (
                      <div className="ml-auto w-2 h-2 bg-current rounded-full animate-pulse"></div>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Secondary Navigation */}
            <nav className="p-4 space-y-2 border-t" style={{ borderTopColor: 'rgba(0, 255, 255, 0.2)' }}>
              <div className="text-cyan-400/60 text-xs font-mono mb-3 px-2">[SYSTEM TOOLS]</div>
              {secondaryNavigation.map((item: any) => {
                const isActive = pathname === item.href;
                const colorClasses = {
                  red: 'text-red-400 border-red-400/50 hover:border-red-400',
                  indigo: 'text-indigo-400 border-indigo-400/50 hover:border-indigo-400',
                  teal: 'text-teal-400 border-teal-400/50 hover:border-teal-400',
                  lime: 'text-lime-400 border-lime-400/50 hover:border-lime-400',
                };

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative overflow-hidden transition-all duration-300 flex items-center space-x-3 px-4 py-2 rounded-lg border ${
                      isActive 
                        ? `${colorClasses[item.color as keyof typeof colorClasses]} bg-current/10` 
                        : `${colorClasses[item.color as keyof typeof colorClasses]} border-transparent`
                    }`}
                    style={{
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <item.icon className={`h-4 w-4 ${isActive ? 'animate-pulse' : ''}`} />
                    <span className="font-mono text-sm">{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* User Profile */}
            <div className="p-4 border-t" style={{ borderTopColor: 'rgba(0, 255, 255, 0.3)' }}>
              <div className="flex items-center space-x-3 p-3 bg-black/60 rounded-xl border" style={{ borderColor: 'rgba(0, 255, 255, 0.3)' }}>
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-xl flex items-center justify-center">
                  <span className="text-black font-black text-lg">
                    {session?.user?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-cyan-400 font-black font-mono text-sm truncate">
                    {session?.user?.name || 'USER'}
                  </p>
                  <p className="text-cyan-400/60 text-xs font-mono">[ADMIN LEVEL 5]</p>
                </div>
              </div>
              
              <button
                onClick={handleSignOut}
                className="relative overflow-hidden transition-all duration-300 w-full mt-3 flex items-center justify-center space-x-2 px-4 py-3 bg-red-500/20 border-2 border-red-400/50 hover:border-red-400 rounded-xl text-red-400 font-black font-mono"
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 0, 255, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <span style={{
                  position: 'absolute',
                  top: 0,
                  left: '-100%',
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                  transition: 'left 0.5s ease'
                }}></span>
                <FiLogOut className="h-4 w-4" />
                <span>[LOGOUT SYSTEM]</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 lg:pl-72">
          {/* Header Cyberpunk Mejorado */}
          <header className="border-b-2 border-cyan-400/30 sticky top-0 z-30" style={{
            background: 'linear-gradient(90deg, rgba(0,0,0,0.9) 0%, rgba(255,0,255,0.1) 50%, rgba(0,0,0,0.9) 100%)',
            backdropFilter: 'blur(20px)'
          }}>
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center flex-1 min-w-0">
                  <div className="mr-8">
                    <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent" style={{ animation: 'glitchText 3s infinite' }}>
                      {title}
                    </h1>
                    {description && (
                      <p className="text-cyan-400/60 font-mono mt-1">{description}</p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 flex-shrink-0">
                  {/* Time Display - Solo renderizar en cliente */}
                  {isClient && (
                    <div className="hidden lg:flex items-center space-x-4 px-4 py-2 bg-black/60 border border-cyan-400/30 rounded-xl">
                      <div className="text-right">
                        <div className="text-cyan-400 font-mono text-lg font-black">{formatTime(currentTime)}</div>
                        <div className="text-cyan-400/60 text-xs font-mono">{formatDate(currentTime)}</div>
                      </div>
                    </div>
                  )}

                  {/* Status Indicators */}
                  <div className="hidden lg:flex items-center space-x-3">
                    <div className="flex items-center space-x-2 px-3 py-1 bg-green-500/20 border border-green-400/50 rounded-full">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-green-400 text-xs font-mono font-black">[ONLINE]</span>
                    </div>
                    <div className="flex items-center space-x-2 px-3 py-1 bg-cyan-500/20 border border-cyan-400/50 rounded-full">
                      <FiShield className="h-3 w-3 text-cyan-400" />
                      <span className="text-cyan-400 text-xs font-mono font-black">[SECURE]</span>
                    </div>
                    <div className="flex items-center space-x-2 px-3 py-1 bg-purple-500/20 border border-purple-400/50 rounded-full">
                      <FiZap className="h-3 w-3 text-purple-400 animate-pulse" />
                      <span className="text-purple-400 text-xs font-mono font-black">[FAST]</span>
                    </div>
                  </div>

                  {/* User Menu */}
                  <div className="hidden lg:flex items-center space-x-3">
                    <div className="flex items-center space-x-3 px-4 py-2 bg-black/60 border border-cyan-400/30 rounded-xl">
                      <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-lg flex items-center justify-center">
                        <span className="text-black font-black text-sm">
                          {session?.user?.name?.charAt(0) || 'U'}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-cyan-400 font-mono text-sm block">
                          {session?.user?.name || 'USER'}
                        </span>
                        <span className="text-cyan-400/60 text-xs font-mono">Admin</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="relative flex-1">
            {children}
          </main>

          {/* Footer Cyberpunk Espectacular */}
          <footer className="border-t-2 border-cyan-400/30" style={{
            background: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,255,255,0.1) 50%, rgba(0,0,0,0.95) 100%)',
            backdropFilter: 'blur(20px)'
          }}>
            <div className="px-6 py-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* System Info */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-lg flex items-center justify-center">
                      <FiCpu className="h-5 w-5 text-black" />
                    </div>
                    <div>
                      <h3 className="text-cyan-400 font-black font-mono">SYSTEM</h3>
                      <p className="text-cyan-400/60 text-xs font-mono">Core v2.0.1</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex justify-between text-cyan-400/60">
                      <span>Uptime:</span>
                      <span className="text-cyan-400">99.9%</span>
                    </div>
                    <div className="flex justify-between text-cyan-400/60">
                      <span>Version:</span>
                      <span className="text-cyan-400">2.0.1</span>
                    </div>
                    <div className="flex justify-between text-cyan-400/60">
                      <span>Build:</span>
                      <span className="text-cyan-400">#2024</span>
                    </div>
                  </div>
                </div>

                {/* Quick Links */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-yellow-400 rounded-lg flex items-center justify-center">
                      <FiLayers className="h-5 w-5 text-black" />
                    </div>
                    <div>
                      <h3 className="text-pink-400 font-black font-mono">MODULES</h3>
                      <p className="text-pink-400/60 text-xs font-mono">Active Systems</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex items-center space-x-2 text-pink-400/60 hover:text-pink-400 transition-colors cursor-pointer">
                      <FiHexagon className="h-3 w-3" />
                      <span>Database Engine</span>
                    </div>
                    <div className="flex items-center space-x-2 text-pink-400/60 hover:text-pink-400 transition-colors cursor-pointer">
                      <FiGitBranch className="h-3 w-3" />
                      <span>API Gateway</span>
                    </div>
                    <div className="flex items-center space-x-2 text-pink-400/60 hover:text-pink-400 transition-colors cursor-pointer">
                      <FiCode className="h-3 w-3" />
                      <span>Code Editor</span>
                    </div>
                  </div>
                </div>

                {/* Security */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-cyan-400 rounded-lg flex items-center justify-center">
                      <FiShield className="h-5 w-5 text-black" />
                    </div>
                    <div>
                      <h3 className="text-green-400 font-black font-mono">SECURITY</h3>
                      <p className="text-green-400/60 text-xs font-mono">Protection Active</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex justify-between text-green-400/60">
                      <span>Firewall:</span>
                      <span className="text-green-400">Enabled</span>
                    </div>
                    <div className="flex justify-between text-green-400/60">
                      <span>SSL:</span>
                      <span className="text-green-400">Active</span>
                    </div>
                    <div className="flex justify-between text-green-400/60">
                      <span>2FA:</span>
                      <span className="text-green-400">On</span>
                    </div>
                  </div>
                </div>

                {/* Performance */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-lg flex items-center justify-center">
                      <FiActivity className="h-5 w-5 text-black" />
                    </div>
                    <div>
                      <h3 className="text-yellow-400 font-black font-mono">PERFORMANCE</h3>
                      <p className="text-yellow-400/60 text-xs font-mono">Real-time Stats</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex justify-between text-yellow-400/60">
                      <span>Response:</span>
                      <span className="text-yellow-400">12ms</span>
                    </div>
                    <div className="flex justify-between text-yellow-400/60">
                      <span>Load:</span>
                      <span className="text-yellow-400">0.45</span>
                    </div>
                    <div className="flex justify-between text-yellow-400/60">
                      <span>Memory:</span>
                      <span className="text-yellow-400">4.2GB</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="mt-6 pt-6 border-t" style={{ borderTopColor: 'rgba(0, 255, 255, 0.2)' }}>
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-cyan-400 text-xs font-mono">SYSTEM OPERATIONAL</span>
                    </div>
                    <span className="text-cyan-400/60 text-xs font-mono"> 2024 CYBER NEXUS</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-cyan-400/60 text-xs font-mono">
                      Last Sync: {isClient ? formatTime(currentTime) : '--:--:--'}
                    </div>
                    <div className="flex items-center space-x-2">
                      <FiCommand className="h-3 w-3 text-cyan-400" />
                      <span className="text-cyan-400/60 text-xs font-mono">Terminal Ready</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
