// src/app/about/page.tsx
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'About HarvestHub • Agricultural Innovation & Global E-Commerce',
  description:
    'Learn about HarvestHub – bridging traditional farming wisdom with cutting-edge agricultural technology and worldwide access to quality farming inputs.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-125 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/n2.jpeg"
            alt="Agricultural landscape"
            fill
            className="object-cover brightness-[0.65] scale-110"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-zinc-950/60 to-zinc-950/90" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight mb-6">
            About <span className="text-lime-400">HarvestHub</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            Empowering farmers, connecting innovation, and delivering quality agricultural solutions worldwide.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-28 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Our <span className="text-lime-400">Mission</span>
            </h2>
            <p className="text-lg text-zinc-300 leading-relaxed mb-6">
              To revolutionize agriculture by making advanced farming tools, high-quality seeds, fertilizers, and smart technology accessible to farmers everywhere — from small family farms in Punjab to large operations across the globe.
            </p>
            <p className="text-lg text-zinc-300 leading-relaxed">
              We believe technology + tradition = sustainable future.
            </p>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 bg-linear-to-br from-lime-500/20 to-yellow-500/10 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-700" />
            <div className="relative bg-zinc-800/60 backdrop-blur-sm border border-zinc-700/50 rounded-3xl p-10 shadow-2xl animate-float">
              <h3 className="text-3xl font-bold mb-6 text-lime-300">Our Vision</h3>
              <p className="text-lg text-zinc-200 leading-relaxed">
                A world where every farmer — regardless of location or scale — has access to the best tools, knowledge, and markets to grow more, waste less, and earn better.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Core <span className="text-lime-400">Values</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Innovation', desc: 'Constantly exploring new technologies to make farming smarter and more sustainable.' },
              { title: 'Quality', desc: 'Only the best inputs — because your harvest deserves nothing less.' },
              { title: 'Transparency', desc: 'Clear pricing, real product origins, honest communication.' },
              { title: 'Community', desc: 'Supporting farmers, listening to customers, building long-term relationships.' },
            ].map((value, i) => (
              <div
                key={i}
                className="group relative bg-zinc-800/40 border border-zinc-700/50 rounded-2xl p-8 hover:border-lime-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(190,242,100,0.15)]"
              >
                <div className="absolute -inset-1 bg-linear-to-br from-lime-500/10 to-yellow-400/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                <h3 className="text-2xl font-bold mb-4 text-lime-300">{value.title}</h3>
                <p className="text-zinc-300">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story / Journey */}
      <section className="py-20 md:py-28 bg-linear-to-b from-zinc-900 to-zinc-950">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-10">
            Our <span className="text-lime-400">Journey</span>
          </h2>
          <div className="text-lg md:text-xl text-zinc-300 leading-relaxed max-w-4xl mx-auto space-y-6">
            <p>
              Founded in the heart of agricultural Pakistan, HarvestHub was born from a simple belief: farmers deserve better tools, better access, and better prices — without complexity or middlemen.
            </p>
            <p>
              What started as a small initiative connecting local growers with quality inputs has grown into a trusted platform serving thousands of customers across provinces and increasingly — across borders.
            </p>
            <p className="pt-4 font-medium text-lime-200">
              Today we continue to grow, learn, and innovate — always putting the farmer first.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-10">
            Ready to be part of the future of farming?
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/shop"
              className="neon-btn inline-block bg-lime-500 hover:bg-lime-400 text-black font-bold text-xl px-12 py-6 rounded-3xl transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Explore Products
            </Link>
            <Link
              href="/contact"
              className="inline-block border-2 border-lime-400/70 hover:bg-lime-500/10 text-lime-300 font-bold text-xl px-12 py-6 rounded-3xl transition-all"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}