'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Plus, Minus, X, Info, ShoppingCart, Snowflake, Flame } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { menuItems } from '@/lib/menuData'
import type { MenuItem } from '@/lib/types'
import { useApp } from '@/lib/context'

const tabs = [
  { id: 'hot', label: 'Hot Ready-to-Eat', icon: Flame },
  { id: 'frozen', label: 'Frozen Home-Style (500g / 1000g)', icon: Snowflake },
]

// For demo purposes: same items but frozen tab shows price doubles
const frozenMultiplier = { '500g': 1.8, '1000g': 3.2 }

const badgeColors: Record<string, string> = {
  Bestseller: 'bg-yellow-400 text-zinc-900',
  'Chef Pick': 'bg-orange-500 text-white',
  Popular: 'bg-pink-500 text-white',
  Classic: 'bg-stone-700 text-white',
  Seasonal: 'bg-emerald-600 text-white',
  'Fan Fave': 'bg-purple-600 text-white',
  Traditional: 'bg-amber-600 text-white',
  Homemade: 'bg-teal-600 text-white',
  Vegan: 'bg-green-600 text-white',
  Spicy: 'bg-red-500 text-white',
}

function InstructionsModal({
  item,
  frozen,
  onClose,
}: {
  item: MenuItem
  frozen: boolean
  onClose: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 z-[300] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 max-w-md w-full shadow-2xl"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-yellow-400 text-xs font-bold uppercase tracking-widest mb-1">
              {frozen ? 'Frozen Reheating Guide' : 'Serving Instructions'}
            </div>
            <h3 className="text-white font-bold text-lg leading-tight">{item.namePt}</h3>
            <p className="text-zinc-400 text-sm">{item.name}</p>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-white p-1 transition-colors">
            <X size={18} />
          </button>
        </div>
        <div className="flex items-start gap-3 bg-zinc-800 rounded-xl p-4">
          {frozen ? (
            <Snowflake size={18} className="text-sky-400 shrink-0 mt-0.5" />
          ) : (
            <Flame size={18} className="text-orange-400 shrink-0 mt-0.5" />
          )}
          <p className="text-zinc-300 text-sm leading-relaxed">
            {frozen
              ? item.frozenInstructions || 'Please ask staff for frozen reheating instructions.'
              : item.cookingInstructions || 'Serve immediately as prepared by our kitchen.'}
          </p>
        </div>
        <div className="mt-4 p-3 bg-zinc-800/50 rounded-lg">
          <p className="text-zinc-500 text-xs">
            <strong className="text-zinc-400">EN:</strong> {item.descriptionEn}
          </p>
          <p className="text-zinc-600 text-xs mt-1">
            <strong className="text-zinc-500">PT:</strong> {item.descriptionPt}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

function MenuCard({
  item,
  frozen,
}: {
  item: MenuItem
  frozen: boolean
}) {
  const { addToCart } = useApp()
  const [qty, setQty] = useState(0)
  const [frozenSize, setFrozenSize] = useState<'500g' | '1000g'>('500g')
  const [modalOpen, setModalOpen] = useState(false)

  const displayPrice = frozen
    ? (item.price * frozenMultiplier[frozenSize]).toFixed(2)
    : item.price.toFixed(2)

  return (
    <>
      <AnimatePresence>
        {modalOpen && (
          <InstructionsModal item={item} frozen={frozen} onClose={() => setModalOpen(false)} />
        )}
      </AnimatePresence>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col group hover:border-zinc-600 transition-all hover:shadow-xl">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement
              img.src = '/images/borscht.png'
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 to-transparent" />
          {item.badge && (
            <span
              className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeColors[item.badge] || 'bg-zinc-700 text-white'
                }`}
            >
              {item.badge}
            </span>
          )}
          <button
            onClick={() => setModalOpen(true)}
            className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white p-1.5 rounded-full transition-colors"
            aria-label="View instructions"
          >
            <Info size={13} />
          </button>
          {frozen && (
            <div className="absolute bottom-2 right-2 flex gap-1">
              {(['500g', '1000g'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setFrozenSize(s)}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition-all ${frozenSize === s
                    ? 'bg-sky-400 text-sky-950'
                    : 'bg-black/50 text-white hover:bg-black/70'
                    }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="text-white font-bold text-sm leading-tight mb-0.5">{item.namePt}</h3>
          <p className="text-zinc-500 text-xs leading-snug mb-1">{item.descriptionEn}</p>
          {frozen && (
            <div className="flex items-center gap-1 text-sky-400 text-[10px] font-semibold mb-1">
              <Snowflake size={10} />
              <span>Frozen · {frozenSize}</span>
            </div>
          )}

          <div className="mt-auto pt-3 flex items-center justify-between">
            <span className="text-yellow-400 font-bold text-lg leading-none">
              {displayPrice}€
            </span>

            {qty === 0 ? (
              <button
                onClick={() => {
                  setQty(1)
                  addToCart(item)
                }}
                className="flex items-center gap-1.5 bg-yellow-400 hover:bg-yellow-300 text-zinc-900 font-bold px-3 py-2 rounded-xl text-xs transition-all active:scale-95"
              >
                <ShoppingCart size={13} />
                Add
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-zinc-800 rounded-xl border border-zinc-700">
                <button
                  onClick={() => setQty((q) => Math.max(0, q - 1))}
                  className="p-1.5 text-zinc-400 hover:text-white transition-colors"
                  aria-label="Decrease"
                >
                  <Minus size={13} />
                </button>
                <span className="text-white font-bold text-sm min-w-[20px] text-center">{qty}</span>
                <button
                  onClick={() => {
                    setQty((q) => q + 1)
                    addToCart(item)
                  }}
                  className="p-1.5 text-zinc-400 hover:text-yellow-400 transition-colors"
                  aria-label="Increase"
                >
                  <Plus size={13} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

// export default function MenuVariant1() {
//   const [activeTab, setActiveTab] = useState<'hot' | 'frozen'>('hot')
//   const [activeCategory, setActiveCategory] = useState<'all' | 'Starters' | 'Main Dishes' | 'Desserts'>('all')

//   const displayed = menuItems.filter(
//     (item) => activeCategory === 'all' || item.category === activeCategory
//   )

//   return (
//     <section id="menu" className="bg-zinc-950 py-16 px-4 sm:px-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Section header */}
//         <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
//           <div>
//             <div className="text-yellow-400 text-xs font-bold uppercase tracking-[0.3em] mb-2">
//               Our Menu
//             </div>
//             <h2 className="text-white font-bold text-3xl sm:text-4xl leading-tight">
//               Order Fresh or Frozen
//             </h2>
//             <p className="text-zinc-500 text-sm mt-2">Click Info for reheating instructions.</p>
//           </div>
//           {/* Category filter */}
//           <div className="flex flex-wrap gap-2">
//             {(['all', 'Starters', 'Main Dishes', 'Desserts'] as const).map((c) => (
//               <button
//                 key={c}
//                 onClick={() => setActiveCategory(c)}
//                 className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${activeCategory === c
//                   ? 'bg-yellow-400 text-zinc-900 border-yellow-400'
//                   : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'
//                   }`}
//               >
//                 {c === 'all' ? 'All' : c}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Tabs */}
//         <div className="flex gap-1 bg-zinc-900 rounded-xl p-1 mb-8 w-fit border border-zinc-800">
//           {tabs.map((t) => (
//             <button
//               key={t.id}
//               onClick={() => setActiveTab(t.id as 'hot' | 'frozen')}
//               className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === t.id
//                 ? t.id === 'hot'
//                   ? 'bg-orange-500 text-white shadow-md'
//                   : 'bg-sky-500 text-white shadow-md'
//                 : 'text-zinc-500 hover:text-zinc-300'
//                 }`}
//             >
//               <t.icon size={15} />
//               <span className="hidden sm:inline">{t.label}</span>
//               <span className="sm:hidden">{t.id === 'hot' ? 'Hot' : 'Frozen'}</span>
//             </button>
//           ))}
//         </div>

//         {/* Grid */}
//         <motion.div
//           layout
//           className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
//         >
//           <AnimatePresence mode="popLayout">
//             {displayed.map((item) => (
//               <motion.div
//                 key={item.id}
//                 layout
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.9 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 <MenuCard item={item} frozen={activeTab === 'frozen'} />
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </motion.div>
//       </div>
//     </section>
//   )
// }



export default function MenuVariant1() {
  const [activeTab, setActiveTab] = useState<'meals' | 'desserts' | 'drinks'>('meals')

  return (
    <div className="w-full bg-zinc-950 text-zinc-300 font-sans">

      {/* 1. RECOMMENDED SECTION */}
      <section className="py-24 px-6 border-b border-zinc-900/60">
        <div className="max-w-6xl mx-auto text-center flex flex-col items-center">
          <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.4em] mb-3">
            Tasty and Crunchy
          </p>
          <h2 className="text-white font-serif font-bold text-4xl sm:text-5xl tracking-tight mb-4">
            Recommended Dishes
          </h2>
          {/* Subtle gold line divider */}
          <div className="w-12 h-[2px] bg-yellow-400/80 mb-6" />
          <p className="text-zinc-400 text-sm max-w-2xl leading-relaxed mb-16">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sedolorm reminusto doeiusmod tempor incidition ulla mco laboris nisi ut aliquip ex ea commo condorico.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
            {[
              { title: 'Crisp Garden Toast', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D' },
              { title: 'Artisanal Sourdough', img: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D' },
              { title: 'Gourmet Greens Wrap', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGZvb2R8ZW58MHx8MHx8fDA%3D' },
              { title: 'Smoked Salmon Slice', img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGZvb2R8ZW58MHx8MHx8fDA%3D' }
            ].map((dish, i) => (
              <div key={i} className="flex flex-col items-center group">
                <div className="relative w-full aspect-square overflow-hidden bg-zinc-900/40 border border-zinc-800/80 rounded-2xl  transition-all duration-300 group-hover:border-zinc-700 group-hover:shadow-2xl shadow-zinc-950">
                  <div className="relative w-full h-full overflow-hidden rounded-xl">
                    <Image
                      src={dish.img}
                      alt={dish.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <h4 className="text-zinc-200 font-serif font-medium text-base mt-4 transition-colors group-hover:text-white">
                  {dish.title}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. TOP RATED MEALS SECTION */}
      <section className="py-24 px-6 border-b border-zinc-900/60 bg-gradient-to-b from-zinc-950 to-zinc-900/20">
        <div className="max-w-6xl mx-auto text-center flex flex-col items-center mb-16">
          <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.4em] mb-3">
            Tasty and Crunchy
          </p>
          <h2 className="text-white font-serif font-bold text-4xl sm:text-5xl tracking-tight mb-4">
            Top Rated Meals
          </h2>
          <div className="w-12 h-[2px] bg-yellow-400/80" />
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Premium Minimalist Tab Switcher & Display */}
          <div className="flex flex-col gap-8 w-full">
            <div className="flex border-b border-zinc-800 w-full gap-8">
              {(['meals', 'desserts', 'drinks'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 transition-all font-bold uppercase text-xs tracking-[0.2em] relative ${activeTab === tab
                    ? 'text-yellow-400'
                    : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-yellow-400"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="bg-zinc-900/30 border border-zinc-800/60 rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-8 shadow-xl">
              <div className="flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-yellow-400/90 text-[10px] font-bold uppercase tracking-widest block mb-2">
                      Featured {activeTab} Selection
                    </span>
                    <p className="text-zinc-400 text-sm leading-relaxed text-left">
                      {activeTab === 'meals' && "Our premium selection features toasted artisanal slices paired with fresh herbs, crisp field greens, and garden vine tomatoes, built perfectly for a balanced plate."}
                      {activeTab === 'desserts' && "Indulge in sweet honey-baked crusts topped with locally sourced wild berries, fresh hand-whipped vanilla cream, and a subtle hint of citrus zest."}
                      {activeTab === 'drinks' && "Hand-pressed fruit shrubs, direct-trade espresso roasts, and wild botanical infusions chilled daily over custom crystal clear rock ice structures."}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="relative w-32 h-32   ">
                <Image
                  src="https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZvb2R8ZW58MHx8MHx8fDA%3D"
                  alt="Feature selection image"
                  fill
                  className="object-contain p-2"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Content Callout */}
          <div className="flex flex-col gap-5 text-left lg:pl-8">
            <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.4em]">
              Tasty and Crunchy
            </p>
            <h3 className="text-white font-serif font-bold text-3xl sm:text-4xl tracking-tight">
              Our Top Meal Everyday
            </h3>
            <p className="text-zinc-400 text-sm leading-relaxed my-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.
            </p>
            <button className="w-fit mt-2 border border-white/70 hover:bg-white hover:text-zinc-950 text-white font-bold px-10 py-3.5 text-xs uppercase tracking-widest transition-all">
              View Our Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* 3. OUR GREAT CHEFS SECTION */}
      <section className="py-24 px-6 border-b border-zinc-900/60">
        <div className="max-w-6xl mx-auto text-center flex flex-col items-center">
          <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.4em] mb-3">
            Meet Our Experts
          </p>
          <h2 className="text-white font-serif font-bold text-4xl sm:text-5xl tracking-tight mb-4">
            Our Great Chefs
          </h2>
          <div className="w-12 h-[2px] bg-yellow-400/80 mb-6" />
          <p className="text-zinc-400 text-sm max-w-2xl leading-relaxed mb-20">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sedolorm reminusto doeiusmod tempor incidition ulla mco laboris nisi ut aliquip.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 w-full">
            {[
              { name: 'Gary Brooks', role: 'Executive Chef', img: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fENoZWZzfGVufDB8fDB8fHww' },
              { name: 'Joe Thomas', role: 'Sous Chef', img: 'https://images.unsplash.com/photo-1731576089270-9e806089a40f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fENoZWZzfGVufDB8fDB8fHww' },
              { name: 'Carol Fox', role: 'Line Cook', img: 'https://images.unsplash.com/photo-1697898109582-40f15c65f174?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fENoZWZzfGVufDB8fDB8fHww' },
              { name: 'Mary Carroll', role: 'Pâtissier', img: 'https://images.unsplash.com/photo-1512485800893-b08ec1ea59b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fENoZWZzfGVufDB8fDB8fHww' }
            ].map((chef, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="relative w-40 h-40 rounded-full overflow-hidden border border-zinc-800 mb-6 transition-all duration-300 group-hover:border-yellow-400/50 shadow-xl shadow-zinc-950">
                  <Image
                    src={chef.img}
                    alt={chef.name}
                    fill
                    className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                  />
                </div>
                <h4 className="text-zinc-100 font-serif font-bold text-lg tracking-wide transition-colors group-hover:text-white">
                  {chef.name}
                </h4>
                <p className="text-yellow-400/90 text-[10px] font-bold uppercase tracking-widest mt-1.5 mb-4">
                  {chef.role}
                </p>
                <p className="text-zinc-400 text-xs leading-relaxed max-w-[220px]">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INGREDIENTS SECTION */}
      <section className="py-28 px-6 bg-gradient-to-t from-zinc-950 to-zinc-900/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center text-left">
          <div className="flex flex-col gap-5">
            <p className="text-yellow-400 text-xs font-bold uppercase tracking-[0.4em]">
              Tasty and Crunchy
            </p>
            <h2 className="text-white font-serif font-bold text-4xl sm:text-5xl tracking-tight">
              Pure Ingredients
            </h2>
            <div className="w-12 h-[2px] bg-yellow-400/80 my-1" />
            <p className="text-zinc-400 text-sm leading-relaxed max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incidition ullamco laboris nisi ut aliquip ex ea commodo condor consectetur.
            </p>
            <button className="w-fit mt-3 border border-white/70 hover:bg-white hover:text-zinc-950 text-white font-bold px-10 py-3.5 text-xs uppercase tracking-widest transition-all">
              Discover Quality
            </button>
          </div>

          {/* Interactive Composition Grid for Ingredients */}
          <div className="flex items-center justify-center lg:justify-end gap-10">
            <div className="relative w-60 h-60 bg-zinc-900/20 border border-zinc-800/80 rounded-2xl p-4 shadow-2xl">
              <div className="relative w-full h-full overflow-hidden rounded-xl">
                <Image
                  src="https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SW5ncmVkaWVudHxlbnwwfHwwfHx8MA%3D%3D"
                  alt="Stone mortar and pestle"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="relative w-40 h-40 bg-zinc-900/40 border border-zinc-800 rounded-full p-3 shadow-xl -mt-12">
              <div className="relative w-full h-full overflow-hidden rounded-full">
                <Image
                  src="https://plus.unsplash.com/premium_photo-1670895801174-8278045808f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fEluZ3JlZGllbnR8ZW58MHx8MHx8fDA%3D"
                  alt="Grated ingredients close up"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}