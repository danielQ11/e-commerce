"use client";

import { useEffect, useMemo } from "react";
import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

// Función pura para generar partículas
const generateParticles = () => {
  return [...Array(20)].map((_, i) => ({
    id: i,
    width: Math.random() * 15 + 5 + 'px',
    height: Math.random() * 15 + 5 + 'px',
    top: Math.random() * 100 + '%',
    left: Math.random() * 100 + '%',
    animation: `float ${Math.random() * 10 + 10}s linear infinite`,
    animationDelay: Math.random() * 5 + 's',
    opacity: Math.random() * 0.5 + 0.1,
  }));
};

export default function HomePage() {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") router.push("/dashboard/");
  }, [status, router]);

  // Generar partículas aleatorias con useMemo para evitar errores de pureza
  const particles = useMemo(() => generateParticles(), []);

  if (status === "loading")
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-t-indigo-500 border-r-indigo-500 border-b-transparent border-l-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-white text-lg font-medium">Cargando tu experiencia...</p>
        </div>
      </div>
    );

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-700 relative overflow-hidden">
      {/* Efectos de fondo mejorados */}
      <div className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/patterns/double-bubble-outline.png')] opacity-10" />
      
      {/* Partículas animadas */}
      {particles.map((particle) => (
        <div 
          key={particle.id}
          className="absolute rounded-full bg-white/30"
          style={{
            width: particle.width,
            height: particle.height,
            top: particle.top,
            left: particle.left,
            animation: particle.animation,
            animationDelay: particle.animationDelay,
            opacity: particle.opacity,
          }}
        />
      ))}

      {/* Tarjeta de login mejorada */}
      <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl rounded-3xl p-8 w-[90%] max-w-md text-center text-white overflow-hidden">
        {/* Efecto de brillo */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-pink-500/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-indigo-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          {/* Logo o ícono */}
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
            </svg>
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight mb-2 bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent">
            E-Commerce
          </h1>
          <p className="text-white/70 mb-8 text-lg">
            Inicia sesión para comenzar
          </p>

          <div className="space-y-4">
            <button
              onClick={() => signIn("google")}
              className="w-full flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 py-3 px-6 rounded-xl text-white font-medium transition-all duration-300 border border-white/20 hover:border-white/30 hover:shadow-lg hover:scale-[1.02] active:scale-95"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path 
                  fill="currentColor" 
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  className="fill-white"
                />
                <path 
                  fill="currentColor" 
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  className="fill-white"
                />
                <path 
                  fill="currentColor" 
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  className="fill-white"
                />
                <path 
                  fill="currentColor" 
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  className="fill-white"
                />
              </svg>
              Continuar con Google
            </button>

            <button
              onClick={() => signIn("github")}
              className="w-full bg-gray-900/70 hover:bg-gray-900/90 py-3 rounded-xl text-white font-medium shadow-lg transition-all duration-300 border border-gray-700"
            >
              Iniciar con GitHub
            </button>
        </div>

          <p className="text-sm text-white/60 mt-8">
            Al continuar, aceptas nuestros{" "}
            <a href="#" className="text-yellow-300 hover:underline">
              términos de uso
            </a>{" "}
            y{" "}
            <a href="#" className="text-yellow-300 hover:underline">
              política de privacidad
            </a>.
          </p>
        </div>
      </div>
    </main>
  );
}
