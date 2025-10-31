"use client";

import { useEffect } from "react";
import { useSession, signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") router.push("/dashboard/");
  }, [status, router]);

  if (status === "loading")
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white text-lg">
        Cargando...
      </div>
    );

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 relative overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/patterns/double-bubble-outline.png')] opacity-10" />

      {/* Círculos animados */}
      <div className="absolute w-80 h-80 bg-pink-400/20 rounded-full blur-3xl -top-10 -left-10 animate-pulse" />
      <div className="absolute w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl bottom-0 right-0 animate-pulse delay-2000" />

      {/* Tarjeta de login */}
      <div className="relative z-10 bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-3xl p-10 w-[90%] max-w-md text-center text-white">
        <h1 className="text-4xl font-extrabold tracking-tight mb-6">
          Bienvenido a <span className="text-yellow-300">NextAuth</span>
        </h1>

        <p className="text-white/80 mb-10 text-lg">
          Inicia sesión con tu cuenta preferida
        </p>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => signIn("google")}
            className="w-full bg-white/20 hover:bg-white/30 py-3 rounded-xl text-white font-medium shadow-lg transition-all duration-300 border border-white/30 backdrop-blur-sm"
          >
            Iniciar con Google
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
    </main>
  );
}
