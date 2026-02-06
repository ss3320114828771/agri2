// src/app/login/page.tsx
import Link from 'next/link';

export const metadata = {
  title: 'Login • HarvestHub',
  description: 'Sign in to your HarvestHub account to manage orders, track deliveries, and access exclusive agricultural deals.',
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center py-16 px-6">
      <div className="w-full max-w-md relative">
        {/* Background glow effect */}
        <div className="absolute inset-0 bg-linear-to-br from-lime-600/10 via-transparent to-yellow-600/5 rounded-3xl blur-3xl" />

        <div className="relative bg-zinc-900/70 backdrop-blur-md border border-zinc-800 rounded-3xl p-8 md:p-10 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-10">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-lime-600 rounded-full flex items-center justify-center text-2xl font-black">
                H
              </div>
              <span className="text-3xl font-black tracking-tight">
                Harvest<span className="text-lime-400">Hub</span>
              </span>
            </Link>
            <h1 className="text-4xl font-bold mb-3">Welcome Back</h1>
            <p className="text-zinc-400">Sign in to continue your farming journey</p>
          </div>

          {/* Login Form */}
          <form className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-zinc-400 mb-2">
                Username or Email
              </label>
              <input
                type="text"
                id="username"
                autoComplete="username"
                className="w-full px-5 py-4 bg-zinc-950 border border-zinc-700 rounded-xl focus:border-lime-500 focus:ring-2 focus:ring-lime-500/30 outline-none transition-all placeholder-zinc-600"
                placeholder="Enter your username or email"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-zinc-400 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                autoComplete="current-password"
                className="w-full px-5 py-4 bg-zinc-950 border border-zinc-700 rounded-xl focus:border-lime-500 focus:ring-2 focus:ring-lime-500/30 outline-none transition-all placeholder-zinc-600"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-lime-500 bg-zinc-800 border-zinc-700 rounded"
                />
                <span className="text-zinc-400">Remember me</span>
              </label>
              <Link href="#" className="text-lime-400 hover:text-lime-300 transition-colors">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="neon-btn w-full bg-lime-600 hover:bg-lime-500 text-black font-bold text-lg py-5 rounded-2xl transition-all shadow-xl mt-4"
            >
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-zinc-900/70 text-zinc-500">Or continue with</span>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              className="flex items-center justify-center gap-3 bg-zinc-800 hover:bg-red-900/30 border border-zinc-700 hover:border-red-500/50 text-white py-4 rounded-xl transition-all"
            >
              <span className="text-xl">▶</span>
              <span>YouTube</span>
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-3 bg-zinc-800 hover:bg-green-900/30 border border-zinc-700 hover:border-green-500/50 text-white py-4 rounded-xl transition-all"
            >
              <span className="text-xl">💬</span>
              <span>WhatsApp</span>
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-3 bg-zinc-800 hover:bg-blue-900/30 border border-zinc-700 hover:border-blue-500/50 text-white py-4 rounded-xl transition-all"
            >
              <span className="text-xl">f</span>
              <span>Facebook</span>
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-3 bg-zinc-800 hover:bg-gray-700/50 border border-zinc-700 hover:border-gray-400/50 text-white py-4 rounded-xl transition-all"
            >
              <span className="text-xl">🐱</span>
              <span>GitHub</span>
            </button>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-zinc-500 mt-10">
            Don't have an account?{' '}
            <Link href="#" className="text-lime-400 hover:text-lime-300 font-medium transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}