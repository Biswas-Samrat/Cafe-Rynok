'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function MenuVariant2() {
  // Testimonial slider state
  const [currentSlide, setCurrentSlide] = useState(0)
  const testimonials = [
    {
      text: "The essential elements of giving are power and love activity and affection and the consciousness of the race testifies that in the high and appropriate exercise of these is a blessedness greater than any other.",
      author: "MARK HOPKINS",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
    },
    {
      text: "Exceptional dining experience! The authentic flavors brought back sweet memories. Every single dish was curated with perfection and absolute balance.",
      author: "ALEXANDER SMITH",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  return (
    <div className="w-full bg-white text-stone-800 font-sans">

      {/* 1. OUR SPECIALTIES SECTION */}
      <section className="py-20 px-4 sm:px-6 max-w-6xl mx-auto text-center">
        <span className="text-stone-400 text-xs uppercase tracking-[0.2em] font-medium block mb-2">
          TASTY AND CRUNCHY
        </span>
        <h2 className="font-serif text-stone-900 text-4xl sm:text-5xl font-bold mb-4">
          Our Specialties
        </h2>
        <p className="text-stone-500 text-sm max-w-2xl mx-auto leading-relaxed mb-12">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sedolorm reminusto doeiusmod tempor incidition ulla mco laboris nisi ut aliquip ex ea commo condorico桀onsectetur adipiscing elitut aliquip.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
            'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=600',
            'https://plus.unsplash.com/premium_photo-1663858367001-89e5c92d1e0e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D'
          ].map((imgUrl, i) => (
            <div key={i} className="relative aspect-square w-full overflow-hidden shadow-lg hover:shadow-xl transition-shadow bg-stone-100">
              <Image
                src={imgUrl}
                alt="Our specialties display"
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 2. DISH CARDS LIST ALTERNATING */}
      <section className="py-20 px-4 sm:px-6 bg-stone-50/50">
        <div className="max-w-4xl mx-auto flex flex-col gap-16">
          {[
            {
              title: "Losos & Vegetables",
              img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=500",
              reverse: false
            },
            {
              title: "Chicken Tagliatelle",
              img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGZvb2R8ZW58MHx8MHx8fDA%3D",
              reverse: true
            },
            {
              title: "Sweet Melancholia",
              img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=500",
              reverse: false
            }
          ].map((dish, idx) => (
            <div
              key={idx}
              className={`flex flex-col md:flex-row items-center gap-12 ${dish.reverse ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="w-full md:w-1/2 flex justify-center">
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 overflow-hidden rounded-full shadow-xl bg-white p-2 border border-stone-100">
                  <div className="relative w-full h-full overflow-hidden rounded-full">
                    <Image
                      src={dish.img}
                      alt={dish.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/2 text-center md:text-left flex flex-col items-center md:items-start gap-3">
                <span className="text-stone-400 text-[10px] uppercase tracking-widest font-bold">
                  TASTY AND CRUNCHY
                </span>
                <h3 className="font-serif text-stone-900 text-3xl font-bold">
                  {dish.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed max-w-sm">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incidition ullamco laboris nisi ut aliquip ex ea commodo condorico consectetur adipiscing elit, sed do eiusmod tempor incidition.
                </p>
                <button className="mt-2 bg-stone-100 border border-stone-200 hover:bg-stone-200 text-stone-800 text-xs font-bold uppercase tracking-widest px-6 py-3 transition-colors">
                  View Our Menu
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TESTIMONIALS SLIDER SECTION */}
      <section className="relative py-24 bg-stone-900 overflow-hidden text-center text-white">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1400"
            alt="Background dish texture"
            fill
            className="object-cover"
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-6 flex flex-col items-center">
          <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white/20 mb-6 bg-stone-800 shadow-md">
            <Image
              src={testimonials[currentSlide].avatar}
              alt={testimonials[currentSlide].author}
              fill
              className="object-cover"
            />
          </div>

          <p className="font-serif italic text-lg sm:text-xl text-stone-200 leading-relaxed max-w-2xl min-h-[120px]">
            &ldquo;{testimonials[currentSlide].text}&rdquo;
          </p>

          <h4 className="text-xs tracking-[0.2em] font-bold mt-4 uppercase text-stone-400">
            {testimonials[currentSlide].author}
          </h4>

          {/* Navigation dots */}
          <div className="flex gap-2.5 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-colors ${currentSlide === index ? 'bg-white' : 'bg-white/30'
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BOOK A TABLE SECTION */}
      <section className="py-20 px-4 sm:px-6 max-w-5xl mx-auto text-center">
        <span className="text-stone-400 text-xs uppercase tracking-[0.2em] font-medium block mb-2">
          TASTY AND CRUNCHY
        </span>
        <h2 className="font-serif text-stone-900 text-4xl sm:text-5xl font-bold mb-4">
          Book a Table
        </h2>
        <p className="text-stone-500 text-sm max-w-2xl mx-auto leading-relaxed mb-12">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sedolorm reminusto doeiusmod tempor incidition ulla mco laboris nisi ut aliquip ex ea commo condorico consectetur adipiscing elitut aliquip.
        </p>

        <form onSubmit={(e) => e.preventDefault()} className="max-w-4xl mx-auto flex flex-col items-center gap-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            <div className="relative border border-stone-200 bg-white px-4 py-3 text-left focus-within:border-stone-400 transition-colors">
              <select className="w-full bg-transparent text-sm text-stone-600 outline-none appearance-none cursor-pointer">
                <option>1 Person</option>
                <option>2 People</option>
                <option>3 People</option>
                <option>4+ People</option>
              </select>
            </div>

            <div className="relative border border-stone-200 bg-white px-4 py-3 text-left focus-within:border-stone-400 transition-colors">
              <input
                type="text"
                defaultValue="07/06/2026"
                className="w-full bg-transparent text-sm text-stone-600 outline-none placeholder-stone-300"
              />
            </div>

            <div className="relative border border-stone-200 bg-white px-4 py-3 text-left focus-within:border-stone-400 transition-colors">
              <input
                type="text"
                defaultValue="7:00 pm"
                className="w-full bg-transparent text-sm text-stone-600 outline-none placeholder-stone-300"
              />
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <button
              type="submit"
              className="bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 text-xs font-bold uppercase tracking-widest px-10 py-4 transition-colors shadow-xs"
            >
              Book a Table
            </button>
            <span className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold block mt-1">
              POWERED BY OPENTABLE
            </span>
          </div>
        </form>
      </section>

    </div>
  )
}