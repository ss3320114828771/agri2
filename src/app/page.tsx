'use client';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="n1.jpeg"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover brightness-75 scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/70 to-black/90" />
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6">
            FUTURE OF<br />
            <span className="text-lime-400">FARMING</span>
          </h1>
          <p className="text-2xl md:text-3xl text-zinc-300 mb-10 max-w-2xl mx-auto">
            Premium agricultural innovation products delivered worldwide
          </p>
          <div className="flex gap-6 justify-center">
            <Link
              href="/shop"
              className="neon-btn bg-lime-400 text-black font-bold text-xl px-12 py-6 rounded-3xl hover:scale-110 transition-all shadow-2xl"
            >
              Shop Now
            </Link>
            <Link
              href="/scope"
              className="border-4 border-white/80 font-bold text-xl px-12 py-6 rounded-3xl hover:bg-white/10 transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-4xl">↓</div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">Featured Innovations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Use ProductCard component here */}
          </div>
        </div>
      </section>

      {/* Rest of sections: About teaser, Services teaser, RGB animated stats, etc. */}
    </>
  );
}