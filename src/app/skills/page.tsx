// src/app/skills/page.tsx
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Our Expertise & Skills • HarvestHub',
  description:
    'HarvestHub brings together deep agricultural knowledge, smart farming technology expertise, supply chain mastery, and digital commerce capabilities to serve modern farmers.',
};

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-112.5 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/N2.jpeg"
            alt="Expert agronomists and smart farming"
            fill
            className="object-cover brightness-[0.65] scale-110"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-zinc-950/65 to-zinc-950/90" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight mb-6">
            Our <span className="text-lime-400">Expertise</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 max-w-4xl mx-auto leading-relaxed">
            Combining traditional farming wisdom with cutting-edge agricultural technology and digital solutions
          </p>
        </div>
      </section>

      {/* Core Skills / Competencies */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Core <span className="text-lime-400">Competencies</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Precision Agriculture',
                description:
                  'Variable rate application, GPS mapping, yield monitoring, and data-driven decision making to maximize output while minimizing input costs.',
                icon: '🎯',
              },
              {
                title: 'Smart Farming Technologies',
                description:
                  'Implementation of IoT sensors, agricultural drones, automated irrigation systems, AI-based crop monitoring, and robotics integration.',
                icon: '🤖',
              },
              {
                title: 'Crop Nutrition & Soil Health',
                description:
                  'Balanced fertilization programs, micronutrient management, organic input strategies, and soil testing interpretation for sustainable productivity.',
                icon: '🧪',
              },
              {
                title: 'Integrated Pest Management (IPM)',
                description:
                  'Biological controls, pheromone traps, resistant varieties, scouting protocols, and judicious use of crop protection products.',
                icon: '🛡️',
              },
              {
                title: 'Digital Supply Chain & E-Commerce',
                description:
                  'End-to-end digital procurement, inventory management, last-mile rural delivery logistics, and transparent online marketplace operations.',
                icon: '📱',
              },
              {
                title: 'Farmer Education & Extension',
                description:
                  'Capacity building programs, field days, digital advisory services, video tutorials, and localized best-practice dissemination.',
                icon: '📖',
              },
            ].map((skill, index) => (
              <div
                key={index}
                className="group relative bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 hover:border-lime-600/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(163,230,53,0.15)]"
              >
                <div className="absolute -inset-1 bg-linear-to-br from-lime-500/10 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10" />

                <div className="text-6xl mb-6 opacity-90 group-hover:opacity-100 transition-opacity">{skill.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-lime-300">{skill.title}</h3>
                <p className="text-zinc-300 leading-relaxed">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Levels / Proficiency */}
      <section className="py-20 md:py-28 bg-zinc-900 border-t border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Proficiency <span className="text-lime-400">Levels</span>
          </h2>

          <div className="space-y-12">
            {[
              { name: 'Precision Farming Tools', level: 95, color: 'lime-400' },
              { name: 'Digital Agriculture Platforms', level: 92, color: 'lime-500' },
              { name: 'Sustainable Input Management', level: 88, color: 'yellow-400' },
              { name: 'Rural Logistics & Delivery', level: 85, color: 'amber-400' },
              { name: 'Farmer Training & Adoption', level: 90, color: 'lime-300' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between mb-3">
                  <span className="text-lg font-medium">{item.name}</span>
                  <span className="text-lg font-bold text-lime-400">{item.level}%</span>
                </div>
                <div className="h-4 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-linear-to-r from-${item.color} to-lime-600 rounded-full transition-all duration-1000`}
                    style={{ width: `${item.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-10">
            Put our expertise to work for <span className="text-lime-400">your farm</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/shop"
              className="neon-btn inline-block bg-lime-500 hover:bg-lime-400 text-black font-bold text-xl px-12 py-6 rounded-3xl transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              Shop Smart Solutions
            </Link>
            <Link
              href="/contact"
              className="inline-block border-2 border-lime-400/70 hover:bg-lime-500/10 text-lime-300 font-bold text-xl px-12 py-6 rounded-3xl transition-all"
            >
              Consult Our Experts
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}