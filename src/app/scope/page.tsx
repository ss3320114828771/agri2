// src/app/scope/page.tsx
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Scope of E-Commerce • Agricultural Innovation & Globalization',
  description:
    'Explore how e-commerce, Industry 4.0, and globalization are transforming modern agriculture — from smart farming to global market access for farmers.',
};

export default function ScopePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Hero Section */}
      <section className="relative h-[65vh] min-h-125 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/N2.jpeg"
            alt="Smart farming technology"
            fill
            className="object-cover brightness-[0.6] scale-110"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-zinc-950/70 to-zinc-950/90" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight mb-6">
            The <span className="text-lime-400">Scope</span> of E-Commerce
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 max-w-4xl mx-auto leading-relaxed">
            How digital commerce, Industry 4.0, and globalization are reshaping agriculture forever
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6 prose prose-invert prose-lg">
          <h2 className="text-4xl md:text-5xl font-bold mb-10 text-center">
            E-Commerce in Agriculture – A New Era
          </h2>

          <p className="text-zinc-300 leading-relaxed mb-8">
            The integration of e-commerce platforms with modern agricultural practices is no longer a future vision — it is the present reality. Farmers, input suppliers, equipment manufacturers, and buyers are now connected in real time through digital marketplaces like HarvestHub.
          </p>

          <p className="text-zinc-300 leading-relaxed mb-8">
            This transformation allows small and medium-scale farmers in remote areas of Punjab, Sindh, KPK, and Balochistan to access high-quality seeds, fertilizers, pesticides, drones, IoT sensors, and machinery — often at better prices and without depending on traditional intermediaries.
          </p>

          <div className="my-12 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 md:p-10 shadow-xl">
            <h3 className="text-3xl font-bold mb-6 text-lime-300">Key Benefits of Agricultural E-Commerce</h3>
            <ul className="space-y-4 text-zinc-200 list-disc pl-6">
              <li>Direct access to verified, high-quality inputs</li>
              <li>Price transparency and competitive comparison</li>
              <li>Elimination or reduction of middlemen costs</li>
              <li>Home delivery even in rural areas</li>
              <li>Access to expert advice, tutorials, and agronomic support</li>
              <li>Opportunity to sell produce directly to larger buyers or exporters</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Industry 4.0 Section */}
      <section className="py-20 md:py-28 bg-zinc-900 border-t border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Industry 4.0 in Agriculture
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-zinc-300 leading-relaxed">
                The Fourth Industrial Revolution (Industry 4.0) brings cyber-physical systems, IoT, AI, big data analytics, robotics, and cloud computing into farming — often called <strong>Agriculture 4.0</strong> or <strong>Smart Farming</strong>.
              </p>

              <p className="text-lg text-zinc-300 leading-relaxed">
                Farmers today use:
              </p>

              <ul className="space-y-3 text-zinc-200 list-disc pl-6">
                <li>Precision agriculture (GPS-guided tractors, variable rate application)</li>
                <li>Drones for crop monitoring and spraying</li>
                <li>Soil & weather sensors + IoT platforms</li>
                <li>AI-based pest & disease detection</li>
                <li>Blockchain for traceability (farm-to-fork transparency)</li>
                <li>Automated irrigation and climate-controlled greenhouses</li>
              </ul>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-linear-to-br from-lime-500/15 to-blue-500/10 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-700" />
              <div className="relative bg-zinc-800/50 border border-zinc-700/50 rounded-3xl p-8 shadow-2xl animate-float">
                <h3 className="text-2xl font-bold mb-6 text-lime-300">Core Technologies Driving Change</h3>
                <ul className="space-y-4 text-zinc-200">
                  <li><strong>IoT</strong> → Real-time data from fields</li>
                  <li><strong>Big Data & AI</strong> → Predictive analytics for yield & weather</li>
                  <li><strong>Robotics & Automation</strong> → Reduced labor dependency</li>
                  <li><strong>5G & Cloud</strong> → Fast, reliable connectivity in rural areas</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Globalization & Market Access */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 prose prose-invert prose-lg">
          <h2 className="text-4xl md:text-5xl font-bold mb-10 text-center">
            Globalization & Agricultural Trade
          </h2>

          <p className="text-zinc-300 leading-relaxed mb-8">
            Globalization has dramatically expanded market opportunities for agricultural producers. Pakistani mangoes reach Europe, Basmati rice goes to the Middle East, and kinnows are exported to Russia — all made faster and more efficient through digital platforms.
          </p>

          <p className="text-zinc-300 leading-relaxed mb-8">
            E-commerce bridges the gap between local producers and global buyers, enabling:
          </p>

          <div className="grid sm:grid-cols-2 gap-8 my-12">
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 hover:border-lime-600/50 transition-all">
              <h3 className="text-2xl font-bold mb-4 text-lime-300">For Farmers</h3>
              <ul className="space-y-3 text-zinc-200 list-disc pl-6">
                <li>Direct export opportunities</li>
                <li>Better price discovery</li>
                <li>Access to international quality standards</li>
              </ul>
            </div>

            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 hover:border-lime-600/50 transition-all">
              <h3 className="text-2xl font-bold mb-4 text-lime-300">For Buyers/Importers</h3>
              <ul className="space-y-3 text-zinc-200 list-disc pl-6">
                <li>Verified origin & quality</li>
                <li>Traceability & certifications</li>
                <li>Bulk ordering with logistics support</li>
              </ul>
            </div>
          </div>

          <p className="text-lg text-zinc-200 italic text-center mt-12">
            "The future of agriculture is not just about growing more — it's about growing smarter, connecting better, and reaching farther."
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-zinc-900/50 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-10">
            Ready to experience the future of farming?
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/shop"
              className="neon-btn inline-block bg-lime-500 hover:bg-lime-400 text-black font-bold text-xl px-12 py-6 rounded-3xl transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Explore Products Now
            </Link>
            <Link
              href="/contact"
              className="inline-block border-2 border-lime-400/70 hover:bg-lime-500/10 text-lime-300 font-bold text-xl px-12 py-6 rounded-3xl transition-all"
            >
              Have Questions?
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}