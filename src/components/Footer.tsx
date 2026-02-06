// src/components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f2a1f] border-t border-zinc-800/50 text-zinc-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 md:gap-12">
          {/* Brand & Description */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-lime-600 rounded-full flex items-center justify-center text-xl font-black text-black">
                H
              </div>
              <span className="text-2xl md:text-3xl font-black tracking-tight">
                Harvest<span className="text-lime-400">Hub</span>
              </span>
            </Link>

            <p className="text-zinc-400 leading-relaxed mb-8 max-w-md">
              Empowering farmers with quality inputs, smart technology, and direct market access — building a stronger, more sustainable agriculture in Pakistan and beyond.
            </p>

            <div className="flex gap-5">
              {['Facebook', 'WhatsApp', 'YouTube', 'Instagram'].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="w-10 h-10 rounded-full bg-zinc-800/70 flex items-center justify-center text-xl hover:bg-lime-600/30 hover:text-lime-300 transition-all duration-300"
                  aria-label={`Follow us on ${platform}`}
                >
                  {platform.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-lime-300 mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'About', href: '/about' },
                { name: 'Services', href: '/services' },
                { name: 'Expertise', href: '/skills' },
                { name: 'Shop', href: '/shop' },
                { name: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-lime-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop Categories */}
          <div>
            <h3 className="text-lg font-bold text-lime-300 mb-6">Categories</h3>
            <ul className="space-y-3">
              {[
                'Seeds',
                'Fertilizers',
                'Pesticides',
                'Irrigation Systems',
                'Smart Farming Tech',
                'Organic Inputs',
              ].map((cat) => (
                <li key={cat}>
                  <Link
                    href="/shop"
                    className="hover:text-lime-400 transition-colors duration-200"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-lg font-bold text-lime-300 mb-6">Get in Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-xl mt-0.5">📍</span>
                <span>
                  Lahore, Punjab<br />
                  Pakistan
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl mt-0.5">📞</span>
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-xl mt-0.5">📧</span>
                <span>support@harvesthub.pk</span>
              </li>
            </ul>

            <div className="mt-8">
              <h4 className="text-sm font-medium text-zinc-500 mb-2">Legal</h4>
              <div className="flex flex-col gap-2 text-sm">
                <Link href="#" className="hover:text-lime-400 transition-colors">
                  Privacy Policy
                </Link>
                <Link href="#" className="hover:text-lime-400 transition-colors">
                  Terms of Service
                </Link>
                <Link href="#" className="hover:text-lime-400 transition-colors">
                  Return & Refund Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-zinc-800/50 bg-black/30">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center md:flex md:justify-between md:items-center text-sm text-zinc-500">
          <div>
            © {currentYear} HarvestHub. All rights reserved.
          </div>
          <div className="mt-3 md:mt-0">
            Made with 🌾 for the farmers of Pakistan
          </div>
        </div>
      </div>
    </footer>
  );
}