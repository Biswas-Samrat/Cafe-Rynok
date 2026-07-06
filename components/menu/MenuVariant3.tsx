'use client'

import Image from 'next/image'
import { ChevronDown } from 'lucide-react'

export default function MenuVariant3() {
  return (
    <div className="w-full bg-[#f5f0e8] text-[#142c26] font-sans antialiased">

      {/* SECTION 1: CUISINE / OUR GOALS & HISTORY */}
      <section className="bg-[#142c26] text-white py-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative flex items-center justify-center gap-4">
            <div className="relative w-72 h-[450px] rounded-t-full overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=600"
                alt="Sommelier tasting wine"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="absolute bottom-12 right-4 w-44 h-60 rounded-t-full border-4 border-[#142c26] overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=400"
                alt="Signature cocktail"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
          <div className="space-y-6 max-w-lg">
            <h4 className="text-4xl md:text-6xl font-serif text-white/10 tracking-widest uppercase select-none">Cuisine</h4>
            <h2 className="text-3xl md:text-4xl font-serif tracking-wide text-white uppercase -mt-8">Our Goals & History</h2>
            <p className="text-white/70 font-light leading-relaxed text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.
            </p>
            <button className="inline-block border border-[#c5a880]/60 hover:border-[#c5a880] text-xs font-semibold tracking-widest uppercase px-8 py-3 transition-colors mt-4">
              Read More
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: SLIDER BAR DECORATION */}
      <section className="bg-black text-white relative py-24 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-30 mix-blend-luminosity">
          <Image
            src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200"
            alt="Fine dining table background"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="relative z-10 flex items-center justify-center gap-12 w-full max-w-5xl px-6 text-center">
          <span className="text-xl md:text-3xl font-serif text-white/30 tracking-widest uppercase hidden sm:block">Cocktails</span>
          <div className="w-12 h-px bg-white/20 hidden sm:block"></div>
          <div>
            <h2 className="text-4xl md:text-6xl font-serif tracking-widest uppercase text-white">Menu</h2>
            <p className="text-xs uppercase tracking-widest text-[#c5a880] mt-2">Main Courses</p>
          </div>
          <div className="w-12 h-px bg-white/20 hidden sm:block"></div>
          <span className="text-xl md:text-3xl font-serif text-white/30 tracking-widest uppercase hidden sm:block">Wine List</span>
        </div>
      </section>

      {/* SECTION 3: BOOK A TABLE RESERVATION FORM (With Added Ambient Background Photo) */}
      <section className="bg-[#142c26] text-white py-24 px-6 md:px-12 lg:px-24 relative overflow-hidden">
        {/* Ambient background picture wrapper */}
        <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
          <Image
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200"
            alt="Fine dinner table setup background"
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
          <div className="lg:col-span-5 space-y-6">
            <h4 className="text-4xl md:text-6xl font-serif text-white/10 tracking-widest uppercase select-none">Reserve</h4>
            <h2 className="text-3xl md:text-4xl font-serif tracking-wide uppercase -mt-8">Book A Table</h2>
            <p className="text-white/40 text-xs uppercase tracking-wider font-semibold">*Reservations Recommended</p>

            <form className="space-y-6 pt-4 max-w-md" onSubmit={(e) => e.preventDefault()}>
              <div className="border-b border-white/20 pb-2 flex items-center justify-between group">
                <select className="bg-transparent text-sm w-full focus:outline-none appearance-none cursor-pointer text-white">
                  <option className="bg-[#142c26]">1 Person</option>
                  <option className="bg-[#142c26]">2 People</option>
                  <option className="bg-[#142c26]">4 People</option>
                  <option className="bg-[#142c26]">6+ People</option>
                </select>
                <ChevronDown size={16} className="text-white/40" />
              </div>

              <div className="border-b border-white/20 pb-2 flex items-center justify-between group">
                <input type="text" defaultValue="13/09/2026" className="bg-transparent text-sm w-full focus:outline-none text-white cursor-pointer" />
                <ChevronDown size={16} className="text-white/40" />
              </div>

              <div className="border-b border-white/20 pb-2 flex items-center justify-between group">
                <select className="bg-transparent text-sm w-full focus:outline-none appearance-none cursor-pointer text-white">
                  <option className="bg-[#142c26]">11:00 am</option>
                  <option className="bg-[#142c26]">01:00 pm</option>
                  <option className="bg-[#142c26]">07:00 pm</option>
                  <option className="bg-[#142c26]">09:00 pm</option>
                </select>
                <ChevronDown size={16} className="text-white/40" />
              </div>

              <button type="submit" className="border border-[#c5a880]/60 hover:border-[#c5a880] text-xs font-semibold tracking-widest uppercase px-10 py-3.5 transition-colors mt-6 bg-transparent">
                Book Now
              </button>
            </form>
            <p className="text-white/40 text-[11px] pt-2">*Powered by OpenTable</p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end items-end h-full">
            <h3 className="font-serif italic text-4xl md:text-5xl text-[#c5a880]/80 tracking-wide text-right self-center lg:self-end mt-12 lg:mt-0">
              Book private dining
            </h3>
          </div>
        </div>
      </section>

      {/* SECTION 4: THEY SAY (TESTIMONIALS) */}
      <section className="bg-[#142c26] text-white py-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative w-full aspect-[4/3] md:max-w-md mx-auto rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=600"
              alt="Guest dining experience"
              fill
              className="object-cover"
              unoptimized
            />
            <div className="absolute bottom-4 left-4 font-serif italic text-[#c5a880] text-lg">
              Our guests say about us
            </div>
          </div>
          <div className="space-y-6 max-w-lg relative">
            <h4 className="text-5xl md:text-7xl font-serif text-white/5 tracking-widest uppercase select-none">They Say</h4>
            <div className="-mt-10 md:-mt-12 space-y-4">
              <p className="text-white/80 font-light text-base leading-relaxed italic">
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
              </p>
              <div className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">
                / BY DORA JOHNS
              </div>
              <div className="flex gap-2 pt-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880]" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CONNECT WITH US (GALLERY) */}
      <section className="bg-[#142c26] text-white py-20 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <h2 className="text-center font-serif text-2xl md:text-3xl tracking-[0.2em] uppercase">Connect With Us</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 items-center">
            <div className="relative aspect-square rounded-bl-[80px] overflow-hidden shadow-md">
              <Image src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=400" alt="Sushi dish" fill className="object-cover" unoptimized />
            </div>
            <div className="relative h-64 rounded-t-full overflow-hidden shadow-md">
              <Image src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400" alt="Steak dish" fill className="object-cover" unoptimized />
            </div>
            <div className="relative aspect-square overflow-hidden shadow-md">
              <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=400" alt="Restaurant interior" fill className="object-cover" unoptimized />
            </div>
            <div className="relative h-64 rounded-t-full overflow-hidden shadow-md">
              <Image src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=400" alt="Pouring champagne" fill className="object-cover" unoptimized />
            </div>
            <div className="relative aspect-square overflow-hidden shadow-md">
              <Image src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=400" alt="Latte art coffee" fill className="object-cover" unoptimized />
            </div>
          </div>

          <p className="text-center text-[10px] uppercase tracking-[0.25em] text-white/40">
            Inspired by you, always <span className="text-white/80">#restaurante</span>
          </p>
        </div>
      </section>

    </div>
  )
}