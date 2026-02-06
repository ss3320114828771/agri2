// src/app/services/page.tsx
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Our Services • HarvestHub',
  description:
    'Discover HarvestHub services: quality agricultural inputs, smart farming solutions, expert consultation, bulk procurement, and global market connections.',
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-112.5 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/image/n1.jpeg"
            alt="Modern farming services"
            fill
            className="object-cover brightness-[0.65] scale-110"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-zinc-950/65 to-zinc-950/90" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight mb-6">
            Our <span className="text-lime-400">Services</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 max-w-4xl mx-auto leading-relaxed">
            Comprehensive solutions from input supply to smart technology and market access
          </p>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            What We <span className="text-lime-400">Offer</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Premium Agricultural Inputs',
                description:
                  'High-quality seeds (hybrid & open-pollinated), fertilizers, pesticides, micronutrients, and organic products — all sourced from trusted manufacturers and verified for authenticity.',
                icon: '🌱',
              },
              {
                title: 'Smart Farming Technology',
                description:
                  'Drones for crop monitoring & spraying, IoT soil & weather sensors, precision irrigation systems, automated greenhouse controls, and AI-powered pest detection tools.',
                icon: '🚁',
              },
              {
                title: 'Bulk & Wholesale Procurement',
                description:
                  'Special pricing and priority delivery for cooperatives, large farms, dealers, and agribusinesses. Flexible payment terms and dedicated account management.',
                icon: '📦',
              },
              {
                title: 'Agronomic Advisory & Support',
                description:
                  'Expert crop planning, soil testing recommendations, integrated pest management strategies, and personalized guidance from qualified agronomists — available online & on-field.',
                icon: '🧑‍🌾',
              },
              {
                title: 'Market Linkage & Export Support',
                description:
                  'Connect farmers directly to buyers, exporters, and processors. Help with quality certification, packaging standards, logistics coordination, and access to international markets.',
                icon: '🌍',
              },
              {
                title: 'Training & Capacity Building',
                description:
                  'Workshops, webinars, and field days on modern farming techniques, digital tools usage, sustainable practices, and climate-resilient agriculture.',
                icon: '📚',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group relative bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 hover:border-lime-600/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(163,230,53,0.15)]"
              >
                <div className="absolute -inset-1 bg-linear-to-br from-lime-500/10 to-yellow-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10" />

                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-lime-300">{service.title}</h3>
                <p className="text-zinc-300 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works / Process */}
      <section className="py-20 md:py-28 bg-zinc-900 border-t border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            How We <span className="text-lime-400">Serve</span> You
          </h2>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { step: '1', title: 'Browse & Select', desc: 'Explore our catalog and choose products that match your needs' },
              { step: '2', title: 'Easy Ordering', desc: 'Add to cart, apply discounts, select delivery options' },
              { step: '3', title: 'Fast Fulfillment', desc: 'Order verification, quality check, and prompt dispatch' },
              { step: '4', title: 'Support & Follow-up', desc: 'Delivery tracking, usage guidance, and after-sales support' },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-lime-600 flex items-center justify-center text-3xl font-black text-black">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-zinc-400">{item.desc}</p>

                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-zinc-700">
                    <div className="w-1/2 h-full bg-lime-500 animate-shine" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-10">
            Ready to elevate your <span className="text-lime-400">farming</span>?
          </h2>
          <p className="text-xl text-zinc-300 mb-12 max-w-3xl mx-auto">
            Whether you're a smallholder farmer or managing large-scale operations — we have services tailored for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/shop"
              className="neon-btn inline-block bg-lime-500 hover:bg-lime-400 text-black font-bold text-xl px-12 py-6 rounded-3xl transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Explore Our Catalog
            </Link>
            <Link
              href="/contact"
              className="inline-block border-2 border-lime-400/70 hover:bg-lime-500/10 text-lime-300 font-bold text-xl px-12 py-6 rounded-3xl transition-all"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}