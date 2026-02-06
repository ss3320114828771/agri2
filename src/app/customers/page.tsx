// src/app/customers/page.tsx
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Our Customers & Partners • HarvestHub',
  description: 'Trusted by thousands of farmers, cooperatives, agribusinesses, and agricultural innovators across Pakistan and beyond.',
};

export default function CustomersPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-112.5 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/N2.jpeg"
            alt="Farmers working together"
            fill
            className="object-cover brightness-[0.65] scale-110"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-zinc-950/65 to-zinc-950/90" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight mb-6">
            Our <span className="text-lime-400">Customers</span> & Partners
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 max-w-4xl mx-auto leading-relaxed">
            Building trust through quality products, reliable delivery, and real results in the field.
          </p>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="py-16 md:py-24 bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '12,500+', label: 'Happy Farmers' },
              { number: '38', label: 'Districts Served' },
              { number: '94%', label: 'Repeat Customers' },
              { number: '4.8/5', label: 'Average Rating' },
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="text-4xl md:text-5xl font-black text-lime-400 mb-3 group-hover:scale-110 transition-transform">
                  {stat.number}
                </div>
                <p className="text-zinc-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            What Our <span className="text-lime-400">Customers</span> Say
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Ahmed Raza',
                location: 'Faisalabad, Punjab',
                role: 'Progressive Farmer (Wheat & Cotton)',
                quote:
                  'Switched to HarvestHub’s hybrid seeds and foliar fertilizers last season — yield increased by 28%. Delivery was on time even during peak season. Highly recommended!',
                rating: 5,
              },
              {
                name: 'Sadia Khan',
                location: 'Multan, Southern Punjab',
                role: 'Vegetable Grower & Exporter',
                quote:
                  'The drip irrigation kits and smart sensors helped us save 40% water while improving fruit quality. Customer support responded within hours — very professional team.',
                rating: 5,
              },
              {
                name: 'Malik Farms',
                location: 'Okara, Punjab',
                role: 'Large Scale Arable Farming',
                quote:
                  'We procure bulk pesticides, micronutrients, and machinery parts from HarvestHub. Consistent quality and best prices in the market. Been a customer since 2022.',
                rating: 4.5,
              },
              {
                name: 'Rana Brothers Agri Coop',
                location: 'Sialkot, Punjab',
                role: 'Farmer Cooperative (30+ members)',
                quote:
                  'Group buying through HarvestHub saved us thousands of rupees. Products always genuine — no duplicates or expired stock. Very transparent business.',
                rating: 5,
              },
              {
                name: 'Dr. Imran Ali',
                location: 'Lahore, Punjab',
                role: 'Agricultural Consultant',
                quote:
                  'I recommend HarvestHub products to most of my clients. Their range of bio-stimulants and organic inputs is excellent and gives visible results in the field.',
                rating: 5,
              },
              {
                name: 'Sajid Hussain',
                location: 'Gujranwala, Punjab',
                role: 'Rice & Sugarcane Farmer',
                quote:
                  'First time ordered online — was skeptical, but packaging was perfect and germination rate of seeds was outstanding (almost 98%). Will order again.',
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="group relative bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 hover:border-lime-600/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(163,230,53,0.15)]"
              >
                <div className="absolute -inset-1 bg-linear-to-br from-lime-500/10 to-yellow-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10" />

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-zinc-800 flex items-center justify-center text-2xl font-bold text-lime-400">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{testimonial.name}</h3>
                    <p className="text-sm text-zinc-500">{testimonial.location}</p>
                    <p className="text-sm text-zinc-400 italic">{testimonial.role}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-zinc-200 leading-relaxed">“{testimonial.quote}”</p>
                </div>

                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-xl ${i < Math.floor(testimonial.rating) ? 'text-lime-400' : 'text-zinc-700'}`}
                    >
                      ★
                    </span>
                  ))}
                  {testimonial.rating % 1 !== 0 && (
                    <span className="text-xl text-lime-400">½</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Logos / CTA Section */}
      <section className="py-20 md:py-28 bg-zinc-900/70 border-t border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            Trusted by Farmers & Businesses Across Pakistan
          </h2>

          <p className="text-xl text-zinc-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            From small family farms to large commercial operations and agricultural cooperatives — we're proud to serve the backbone of our economy.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/shop"
              className="neon-btn inline-block bg-lime-500 hover:bg-lime-400 text-black font-bold text-xl px-12 py-6 rounded-3xl transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Browse Products
            </Link>
            <Link
              href="/contact"
              className="inline-block border-2 border-lime-400/70 hover:bg-lime-500/10 text-lime-300 font-bold text-xl px-12 py-6 rounded-3xl transition-all"
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}