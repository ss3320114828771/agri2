// src/app/suggestions/page.tsx
import Link from 'next/link';

export const metadata = {
  title: 'Suggestions & Feedback • HarvestHub',
  description:
    'Share your valuable suggestions, feedback, ideas or report issues — help us improve agricultural solutions for farmers across Pakistan.',
};

export default function SuggestionsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Hero / Header */}
      <section className="relative h-[55vh] min-h-105 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/n2.jpeg"
            alt="Farmers giving feedback"
            className="w-full h-full object-cover brightness-[0.62] scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-zinc-950/70 to-zinc-950/92" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-6">
            Your Voice <span className="text-lime-400">Matters</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed">
            Share suggestions, feedback, ideas or report issues — help us build a better platform for farmers
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6">
          {/* Form Card */}
          <div className="relative">
            {/* Glow background */}
            <div className="absolute inset-0 bg-linear-to-br from-lime-600/10 via-transparent to-yellow-600/5 rounded-3xl blur-3xl" />

            <form className="relative bg-zinc-900/75 backdrop-blur-sm border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl space-y-7">
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-lime-300 text-center">
                Send Your Feedback
              </h2>
              <p className="text-zinc-400 text-center mb-10">
                All fields are optional except message — we read every submission
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">
                    Name (optional)
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-5 py-4 bg-zinc-950 border border-zinc-700 rounded-xl focus:border-lime-500 focus:ring-2 focus:ring-lime-500/30 outline-none transition-all placeholder-zinc-600"
                    placeholder="Your name or farm name"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-zinc-400 mb-2">
                    Phone / WhatsApp (optional)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-5 py-4 bg-zinc-950 border border-zinc-700 rounded-xl focus:border-lime-500 focus:ring-2 focus:ring-lime-500/30 outline-none transition-all placeholder-zinc-600"
                    placeholder="+92 300 1234567"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">
                  Email (optional)
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-5 py-4 bg-zinc-950 border border-zinc-700 rounded-xl focus:border-lime-500 focus:ring-2 focus:ring-lime-500/30 outline-none transition-all placeholder-zinc-600"
                  placeholder="hafizsyedsajidhussain@gmail.com"
                />
              </div>

              <div>
                <label htmlFor="type" className="block text-sm font-medium text-zinc-400 mb-2">
                  Category
                </label>
                <select
                  id="type"
                  className="w-full px-5 py-4 bg-zinc-950 border border-zinc-700 rounded-xl focus:border-lime-500 focus:ring-2 focus:ring-lime-500/30 outline-none transition-all text-zinc-200"
                >
                  <option value="">Select category (optional)</option>
                  <option value="product">Product / Quality</option>
                  <option value="delivery">Delivery / Shipping</option>
                  <option value="website">Website / App Experience</option>
                  <option value="suggestion">New Product / Feature Suggestion</option>
                  <option value="support">Customer Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">
                  Your Message / Suggestion <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="message"
                  rows={7}
                  className="w-full px-5 py-4 bg-zinc-950 border border-zinc-700 rounded-xl focus:border-lime-500 focus:ring-2 focus:ring-lime-500/30 outline-none transition-all resize-none placeholder-zinc-600"
                  placeholder="Tell us what you think, suggest improvements, report issues, or share your ideas..."
                  required
                />
              </div>

              <button
                type="submit"
                className="neon-btn w-full bg-lime-600 hover:bg-lime-500 text-black font-bold text-lg py-5 rounded-2xl transition-all shadow-xl flex items-center justify-center gap-3 group mt-4"
              >
                <span>Submit Feedback</span>
                <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <p className="text-center text-sm text-zinc-500 pt-6">
                We respect your privacy — your information will only be used to improve our services.
              </p>
            </form>
          </div>

          {/* Alternative contact ways */}
          <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 hover:border-lime-600/40 transition-all">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-bold mb-3 text-lime-300">WhatsApp</h3>
              <p className="text-zinc-400">Send us a quick message</p>
              <a
                href="https://wa.me/923084591993"
                className="mt-4 inline-block text-lime-400 hover:text-lime-300 font-medium"
              >
                +92 3084591993 →
              </a>
            </div>

            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 hover:border-lime-600/40 transition-all">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="text-xl font-bold mb-3 text-lime-300">Email</h3>
              <p className="text-zinc-400">Detailed feedback welcome</p>
              <a
                href="mailto:feedback@harvesthub.pk"
                className="mt-4 inline-block text-lime-400 hover:text-lime-300 font-medium"
              >
                hafizsyedsajidhussain@gmail.com →
              </a>
            </div>

            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 hover:border-lime-600/40 transition-all">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-3 text-lime-300">Google / Facebook</h3>
              <p className="text-zinc-400">Leave public review</p>
              <div className="mt-4 text-zinc-500 text-sm">(links coming soon)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Thank You / Motivation */}
      <section className="py-20 bg-zinc-900/50 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Thank you for helping us <span className="text-lime-400">grow</span>
          </h2>
          <p className="text-xl text-zinc-300 mb-12 leading-relaxed">
            Every suggestion, idea and feedback helps us serve farmers better — together we build stronger agriculture in Pakistan.
          </p>

          <Link
            href="/shop"
            className="inline-block bg-lime-500 hover:bg-lime-400 text-black font-bold text-xl px-12 py-6 rounded-3xl transition-all shadow-xl hover:shadow-2xl hover:scale-105"
          >
            Continue Shopping →
          </Link>
        </div>
      </section>
    </main>
  );
}