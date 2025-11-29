'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { 
  FiHome, 
  FiPackage, 
  FiSettings, 
  FiLogOut,
  FiShoppingBag,
  FiTrendingUp,
  FiUsers,
  FiMenu,
  FiX
} from 'react-icons/fi';
import { useState } from 'react';

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  description?: string;
}

const navigation = [
  { name: 'Panel de Control', href: '/dashboard', icon: FiHome },
  { name: 'Productos', href: '/dashboard', icon: FiPackage },
  { name: 'Ventas', href: '/dashboard/sales', icon: FiShoppingBag },
  { name: 'Estadísticas', href: '/dashboard/analytics', icon: FiTrendingUp },
  { name: 'Clientes', href: '/dashboard/customers', icon: FiUsers },
  { name: 'Configuración', href: '/dashboard/settings', icon: FiSettings },
];

export default function DashboardLayout({ children, title, description }: DashboardLayoutProps) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = () => {
    signOut({ callbackUrl: '/' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header Minimalista */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">E</span>
                </div>
                <h1 className="text-lg font-semibold text-gray-900">E-Commerce</h1>
              </div>
              <div className="ml-10 flex space-x-8">
                <Link href="/dashboard" className="text-gray-900 hover:text-gray-600 px-3 py-2 text-sm font-medium">
                  Dashboard
                </Link>
                <Link href="/dashboard/analytics" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                  Analytics
                </Link>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="text-gray-400 hover:text-gray-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 text-sm font-medium">
                    {session?.user?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <span className="text-sm text-gray-700">{session?.user?.name || 'Usuario'}</span>
              </div>
              <button
                onClick={handleSignOut}
                className="text-gray-500 hover:text-gray-700 text-sm font-medium"
              >
                Salir
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          {description && (
            <p className="text-gray-600 mt-1">{description}</p>
          )}
        </div>
        
        {children}
      </main>
    </div>
  );
}
