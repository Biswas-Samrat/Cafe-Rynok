"use client"

import { useApp } from "@/lib/context"

export default function Footer() {
  const { variant } = useApp()

  const dark = variant === 1
  const vibrant = variant === 3

  return (
    <footer
      className={`w-full border-t font-sans ${
        dark
          ? "bg-zinc-950 border-zinc-800 text-zinc-400"
          : vibrant
          ? "bg-amber-950 border-amber-800 text-amber-200"
          : "bg-stone-100 border-stone-200 text-stone-500"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold font-serif ${
                dark
                  ? "bg-amber-500 text-zinc-950"
                  : vibrant
                  ? "bg-amber-400 text-amber-950"
                  : "bg-emerald-800 text-white"
              }`}
            >
              R
            </div>
            <span
              className={`text-xl font-serif font-bold ${
                dark ? "text-white" : vibrant ? "text-amber-100" : "text-stone-800"
              }`}
            >
              Café Rynok
            </span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            Authentic Ukrainian cuisine from the heart of Lviv&apos;s old market square. Farm-fresh ingredients, centuries-old recipes, modern soul.
          </p>
          <div className="flex gap-4 mt-6">
            {["FB", "IG", "TK", "YT"].map((s) => (
              <button
                key={s}
                className={`w-9 h-9 rounded-full text-xs font-bold border transition-colors ${
                  dark
                    ? "border-zinc-700 text-zinc-400 hover:border-amber-500 hover:text-amber-500"
                    : vibrant
                    ? "border-amber-700 text-amber-300 hover:border-amber-400 hover:text-amber-400"
                    : "border-stone-300 text-stone-400 hover:border-emerald-700 hover:text-emerald-700"
                }`}
                aria-label={`Visit our ${s} page`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3
            className={`text-xs font-bold uppercase tracking-widest mb-5 ${
              dark ? "text-amber-500" : vibrant ? "text-amber-400" : "text-emerald-700"
            }`}
          >
            Explore
          </h3>
          <ul className="space-y-3 text-sm">
            {["Menu", "About Us", "Reservations", "Delivery", "Cultural Events", "Blog"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className={`transition-colors hover:${
                    dark ? "text-amber-400" : vibrant ? "text-amber-300" : "text-emerald-700"
                  } ${dark ? "hover:text-amber-400" : vibrant ? "hover:text-amber-300" : "hover:text-emerald-700"}`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3
            className={`text-xs font-bold uppercase tracking-widest mb-5 ${
              dark ? "text-amber-500" : vibrant ? "text-amber-400" : "text-emerald-700"
            }`}
          >
            Visit Us
          </h3>
          <address className="not-italic text-sm space-y-3">
            <p className="leading-relaxed">
              3 Rynok Square<br />
              Lviv, Ukraine 79000
            </p>
            <p>
              <a href="tel:+380321234567" className="hover:underline">+38 (032) 123-45-67</a>
            </p>
            <p>
              <a href="mailto:hello@caferynok.ua" className="hover:underline">hello@caferynok.ua</a>
            </p>
            <div className={`text-xs mt-4 pt-4 border-t ${dark ? "border-zinc-800" : vibrant ? "border-amber-800" : "border-stone-200"}`}>
              <p className="font-semibold mb-1">Hours</p>
              <p>Mon–Fri: 8:00 – 22:00</p>
              <p>Sat–Sun: 9:00 – 23:00</p>
            </div>
          </address>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className={`border-t px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ${
          dark ? "border-zinc-800" : vibrant ? "border-amber-800" : "border-stone-200"
        }`}
      >
        <p>&copy; 2026 Café Rynok. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
          <a href="#" className="hover:underline">Cookies</a>
        </div>
      </div>
    </footer>
  )
}
