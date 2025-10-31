"use client";

import EmailForm from "../components/EmailForm";
import OrderEmailButton from "../components/OrderEmailButton";

export default function DashboardPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#00ffff20,_transparent_70%)] blur-3xl"></div>

      <h1 className="text-4xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 drop-shadow-lg animate-pulse">
        💌 HOLAAA
      </h1>

      <EmailForm />
     
    </main>
  );
}
