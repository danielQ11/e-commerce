"use client";

import { usePathname } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // No mostrar navbar y footer en el dashboard
  const isDashboardPage = pathname?.startsWith('/dashboard');
  
  return (
    <SessionProvider>
      {!isDashboardPage && <Navbar />}
      <main className={!isDashboardPage ? "p-8" : ""}>
        {children}
      </main>
      {!isDashboardPage && <Footer />}
    </SessionProvider>
 
  );
}
