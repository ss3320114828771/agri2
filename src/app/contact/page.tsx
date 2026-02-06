// src/app/contact/page.tsx
import Link from 'next/link';
import { Mail, Phone, MapPin, Send } from 'lucide-react'; // ← remove if you don't want external icons
// If you want ZERO external packages → replace icons with pure emoji or SVG below

export const metadata = {
  title: 'Contact HarvestHub • Get in Touch',
  description: 'Contact our team for agricultural innovation products, support, partnerships or general inquiries.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Hero / Header */}
      <section className="relative h-[50vh] min-h-100 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/n1.jpeg"
            alt="Contact background - farming landscape"
            className="w-full h-full object-cover brightness-[0.6] scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-zinc-950/70 to-zinc-950/95" />
        </div>

        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-6">
            Get in <span className="text-lime-400">Touch</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 max-w-3xl mx-auto">
            We're here to help farmers grow better — reach out anytime
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Left – Contact Info + Map placeholder */}
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Let's <span className="text-lime-400">Connect</span>
              </h2>
              <p className="text-lg text-zinc-300 leading-relaxed mb-10">
                Have questions about our products, need help with an order, or interested in becoming a partner? Our team is ready to assist.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-6">
              {[
                {
                  icon: '📍',
                  title: 'Visit Us',
                  content: 'HarvestHub Headquarters\nLahore, bhawana, Pakistan',
                  link: null,
                },
                {
                  icon: '📧',
                  title: 'Email Us',
                  content: 'support@harvesthub.pk\nsales@harvesthub.pk',
                  link: 'mailto:support@harvesthub.pk',
                },
                {
                  icon: '📞',
                  title: 'Call Us',
                  content: '+92 3084591993\nMon–Sat: 9:00 AM – 6:00 PM',
                  link: 'tel:+923084591993',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-5 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 hover:border-lime-600/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(163,230,53,0.12)]"
                >
                  <div className="text-3xl">{item.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-lime-300">{item.title}</h3>
                    {item.link ? (
                      <a
                        href={item.link}
                        className="text-zinc-300 hover:text-lime-400 transition-colors whitespace-pre-line"
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-zinc-300 whitespace-pre-line">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Follow Us</h3>
              <div className="flex gap-5">
                {['Facebook', 'WhatsApp', 'YouTube', 'Instagram'].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-xl hover:bg-lime-600/20 hover:text-lime-400 transition-all"
                    aria-label={platform}
                  >
                    {platform.charAt(0)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right – Contact Form */}
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-lime-600/10 via-transparent to-yellow-600/5 rounded-3xl blur-2xl" />
            
            <form className="relative bg-zinc-900/70 backdrop-blur-sm border border-zinc-800 rounded-3xl p-8 md:p-10 shadow-2xl space-y-6">
              <h2 className="text-3xl font-bold mb-2 text-lime-300">Send Message</h2>
              <p className="text-zinc-400 mb-8">We'll get back to you within 24 hours</p>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-5 py-4 bg-zinc-950 border border-zinc-700 rounded-xl focus:border-lime-500 focus:ring-2 focus:ring-lime-500/30 outline-none transition-all"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-5 py-4 bg-zinc-950 border border-zinc-700 rounded-xl focus:border-lime-500 focus:ring-2 focus:ring-lime-500/30 outline-none transition-all"
                    placeholder="hafizsyedsajidhussain@gmail.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-zinc-400 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-5 py-4 bg-zinc-950 border border-zinc-700 rounded-xl focus:border-lime-500 focus:ring-2 focus:ring-lime-500/30 outline-none transition-all"
                  placeholder="How can we help you?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-5 py-4 bg-zinc-950 border border-zinc-700 rounded-xl focus:border-lime-500 focus:ring-2 focus:ring-lime-500/30 outline-none transition-all resize-none"
                  placeholder="Your message here..."
                  required
                />
              </div>

              <button
                type="submit"
                className="neon-btn w-full bg-lime-600 hover:bg-lime-500 text-black font-bold text-lg py-5 rounded-2xl transition-all shadow-xl flex items-center justify-center gap-3 group"
              >
                <span>Send Message</span>
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-center text-sm text-zinc-500 pt-4">
                We respect your privacy — your information is safe with us.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-20 bg-zinc-900/50 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Ready to revolutionize your <span className="text-lime-400">farming</span>?
          </h2>
          <Link
            href="/shop"
            className="inline-block bg-lime-500 hover:bg-lime-400 text-black font-bold text-xl px-12 py-6 rounded-3xl transition-all shadow-2xl hover:shadow-[0_0_40px_rgba(163,230,53,0.4)] hover:scale-105"
          >
            Explore Our Products →
          </Link>
        </div>
      </section>
    </main>
  );
}