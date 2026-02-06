'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-[#0f2a1f] text-white sticky top-0 z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3">
          <img src="/images/Ni.jpeg" alt="Logo" className="w-10 h-10 rounded-full object-cover" />
          <div className="text-3xl font-black tracking-tighter">
            HARVEST<span className="text-lime-400">HUB</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-10 text-lg font-medium">
          <Link href="/" className="hover:text-lime-400 transition">Home</Link>
          <Link href="/about" className="hover:text-lime-400 transition">About</Link>
          <Link href="/services" className="hover:text-lime-400 transition">Services</Link>
          <Link href="/skills" className="hover:text-lime-400 transition">Expertise</Link>
          <Link href="/customers" className="hover:text-lime-400 transition">Customers</Link>
          <Link href="/shop" className="hover:text-lime-400 transition">Shop</Link>
          <Link href="/scope" className="hover:text-lime-400 transition">Scope</Link>
          <Link href="/contact" className="hover:text-lime-400 transition">Contact</Link>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/login"
            className="neon-btn bg-white text-[#0f2a1f] font-bold px-8 py-3 rounded-2xl hover:bg-lime-400 transition-all shadow-xl"
          >
            Login
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-3xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0f2a1f] py-8 px-6 flex flex-col gap-6 text-xl font-medium">
          {/* same links */}
        </div>
      )}
    </nav>
  );
}