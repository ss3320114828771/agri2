// src/app/shop/page.tsx
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Shop • HarvestHub – Agricultural Inputs & Smart Farming Solutions',
  description:
    'Browse premium seeds, fertilizers, pesticides, smart farming tech, irrigation systems, and more. Quality products delivered across Pakistan.',
};

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  inStock: boolean;
};

const products: Product[] = [
  {
    id: 1,
    name: 'Hybrid Maize Seed – Gold Series (5 kg)',
    category: 'Seeds',
    price: 2850,
    originalPrice: 3200,
    image: '/images/Ni.jpeg',
    rating: 4.8,
    inStock: true,
  },
  {
    id: 2,
    name: 'NPK 20-20-20 Water Soluble Fertilizer (25 kg)',
    category: 'Fertilizers',
    price: 7450,
    image: '/images/N2.jpeg',
    rating: 4.7,
    inStock: true,
  },
  {
    id: 3,
    name: 'Agricultural Drone – Spraying Model (10L Tank)',
    category: 'Smart Farming',
    price: 485000,
    originalPrice: 520000,
    image: '/images/N2.jpeg',
    rating: 4.9,
    inStock: false,
  },
  {
    id: 4,
    name: 'Drip Irrigation Kit – 1 Acre Complete Set',
    category: 'Irrigation',
    price: 28500,
    image: '/images/Ni.jpeg',
    rating: 4.6,
    inStock: true,
  },
  {
    id: 5,
    name: 'Bio Pesticide – Neem Oil Based (1 Liter)',
    category: 'Pesticides',
    price: 1450,
    originalPrice: 1680,
    image: '/images/N2.jpeg',
    rating: 4.5,
    inStock: true,
  },
  {
    id: 6,
    name: 'Soil Moisture & pH Sensor Kit + Mobile App',
    category: 'Smart Farming',
    price: 12400,
    image: '/images/Ni.jpeg',
    rating: 4.8,
    inStock: true,
  },
  {
    id: 7,
    name: 'Hybrid Wheat Seed – Super Yield (10 kg)',
    category: 'Seeds',
    price: 4200,
    image: '/images/N2.jpeg',
    rating: 4.7,
    inStock: true,
  },
  {
    id: 8,
    name: 'Potassium Humate – 98% Soluble (5 kg)',
    category: 'Organic Inputs',
    price: 3950,
    originalPrice: 4500,
    image: '/images/Ni.jpeg',
    rating: 4.9,
    inStock: true,
  },
];

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Hero / Header */}
      <section className="relative h-[50vh] min-h-100 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/N2.jpeg"
            alt="Agricultural products showcase"
            fill
            className="object-cover brightness-[0.6] scale-110"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-zinc-950/70 to-zinc-950/95" />
        </div>

        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-6">
            HarvestHub <span className="text-lime-400">Shop</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 max-w-3xl mx-auto">
            Quality inputs • Smart technology • Fast delivery across Pakistan
          </p>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Simple filter bar (static for now) */}
          <div className="flex flex-wrap gap-4 mb-10 items-center justify-between">
            <div className="flex flex-wrap gap-3">
              <button className="px-5 py-2.5 bg-lime-600 text-black font-medium rounded-full hover:bg-lime-500 transition">
                All
              </button>
              <button className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-full transition">
                Seeds
              </button>
              <button className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-full transition">
                Fertilizers
              </button>
              <button className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-full transition">
                Pesticides
              </button>
              <button className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-full transition">
                Smart Tech
              </button>
            </div>
            <div className="text-zinc-400 text-sm">
              Showing {products.length} products
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="group relative bg-zinc-900/70 border border-zinc-800 rounded-2xl overflow-hidden hover:border-lime-600/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(163,230,53,0.15)]"
              >
                {/* Image + Badge */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {product.originalPrice && (
                    <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </div>
                  )}

                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="bg-zinc-800 text-zinc-300 px-6 py-3 rounded-full font-bold text-lg">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="text-sm text-zinc-500 mb-2">{product.category}</div>
                  <h3 className="text-lg font-bold mb-2 line-clamp-2 min-h-11">
                    {product.name}
                  </h3>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`text-lg ${i < Math.floor(product.rating) ? 'text-lime-400' : 'text-zinc-700'}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-zinc-500">({product.rating})</span>
                  </div>

                  <div className="flex items-baseline gap-3 mb-5">
                    <span className="text-2xl font-black text-lime-400">
                      Rs. {product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-zinc-500 line-through">
                        Rs. {product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-3">
                    <button
                      className="flex-1 bg-lime-600 hover:bg-lime-500 text-black font-bold py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={!product.inStock}
                    >
                      Add to Cart
                    </button>
                    <Link
                      href={`/product/${product.id}`}
                      className="flex-1 border border-zinc-700 hover:border-lime-500 text-center py-3 rounded-xl transition-all"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination (static demo) */}
          <div className="flex justify-center items-center gap-4 mt-16">
            <button className="px-5 py-3 bg-zinc-800 rounded-lg hover:bg-zinc-700 transition disabled:opacity-50" disabled>
              Previous
            </button>
            <span className="px-5 py-3 bg-lime-600/20 rounded-lg font-medium">1</span>
            <button className="px-5 py-3 bg-zinc-800 rounded-lg hover:bg-zinc-700 transition">
              Next
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-zinc-900/50 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Need help choosing the right product?
          </h2>
          <Link
            href="/contact"
            className="inline-block border-2 border-lime-400/70 hover:bg-lime-500/10 text-lime-300 font-bold text-xl px-12 py-6 rounded-3xl transition-all"
          >
            Contact Our Agronomist →
          </Link>
        </div>
      </section>
    </main>
  );
}