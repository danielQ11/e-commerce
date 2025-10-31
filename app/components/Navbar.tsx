"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-cyan-500/50 shadow-[0_0_10px_#00ffff]">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4 text-cyan-400">
        <Link href="/" className="text-2xl font-extrabold tracking-widest hover:text-pink-500 transition-colors">
          ⚡ Eso brad
        </Link>
        <div className="flex gap-6 text-lg">
          <Link href="/dashboard" className="hover:text-pink-500 transition-colors">
            Dashboard
          </Link>
          <Link href="/about" className="hover:text-green-400 transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-purple-400 transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
