// "use client"

// import Image from "next/image"
// import Link from "next/link"
// import { ArrowLeft, ShoppingCart } from "lucide-react"
// import { menuItems } from "@/lib/menuData"

// export default function MenuPage() {
//   const categories = Array.from(new Set(menuItems.map((i) => i.category)))

//   return (
//     <div className="min-h-screen bg-stone-50">
//       {/* Top bar */}
//       <div className="bg-white border-b border-stone-200 sticky top-0 z-40">
//         <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">
//           <Link
//             href="/"
//             className="flex items-center gap-2 text-stone-600 hover:text-stone-900 text-sm font-medium transition-colors"
//           >
//             <ArrowLeft size={16} />
//             Back to Home
//           </Link>
//           <div className="h-4 w-px bg-stone-300" />
//           <div className="flex items-center gap-2">
//             <Image src="/images/cafe-rynok-logo.png" alt="Café Rynok" width={32} height={32} className="rounded-full" />
//             <span className="font-bold text-stone-900">Café Rynok — Full Menu</span>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-6xl mx-auto px-6 py-12">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <p className="text-stone-500 text-sm uppercase tracking-widest font-semibold mb-3">Ukrainian Kitchen · Coimbra</p>
//           <h1 className="text-stone-900 font-serif text-5xl font-bold mb-4">Our Menu</h1>
//           <p className="text-stone-500 text-base max-w-xl mx-auto leading-relaxed">
//             Handcrafted daily by Ukrainian women at the heart of Coimbra&apos;s Municipal Market.
//             Authentic recipes, local ingredients.
//           </p>
//         </div>

//         {/* Category sections */}
//         {categories.map((cat) => (
//           <section key={cat} className="mb-14">
//             <h2 className="text-stone-800 font-serif text-2xl font-bold mb-6 pb-2 border-b border-stone-200">
//               {cat}
//             </h2>
//             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {menuItems.filter((i) => i.category === cat).map((item) => (
//                 <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
//                   <div className="relative aspect-[4/3]">
//                     <Image src={item.image} alt={item.name} fill className="object-cover" />
//                   </div>
//                   <div className="p-4">
//                     <div className="flex items-start justify-between gap-2 mb-1">
//                       <h3 className="font-bold text-stone-900 text-base">{item.name}</h3>
//                       <span className="font-bold text-stone-900 text-base shrink-0">€{item.price.toFixed(2)}</span>
//                     </div>
//                     <p className="text-stone-500 text-sm leading-relaxed">{item.description}</p>
//                     {item.tags && (
//                       <div className="flex flex-wrap gap-1.5 mt-3">
//                         {item.tags.map((t: string) => (
//                           <span key={t} className="text-[10px] font-semibold bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full">{t}</span>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </section>
//         ))}

//         {/* Order CTA */}
//         <div className="mt-16 bg-stone-900 rounded-3xl p-10 text-center">
//           <h2 className="text-white font-serif text-3xl font-bold mb-3">Ready to Order?</h2>
//           <p className="text-stone-400 mb-6">Order for delivery or come find us at the market Tue–Sat, 12h–15h.</p>
//           <div className="flex flex-wrap justify-center gap-4">
//             <a
//               href="https://caferynok-delivery.lovable.app"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-stone-900 font-bold px-8 py-3 rounded-full text-sm transition-all"
//             >
//               <ShoppingCart size={16} />
//               Order Delivery
//             </a>
//             <Link
//               href="/"
//               className="flex items-center gap-2 border border-stone-600 hover:border-stone-400 text-stone-300 font-semibold px-8 py-3 rounded-full text-sm transition-all"
//             >
//               Back to Home
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
"use client"

import Image from "next/image"
import { ShoppingCart } from "lucide-react"
import { menuItems } from "@/lib/menuData"
import Link from "next/link"

export default function MenuPage() {
  const categories = Array.from(new Set(menuItems.map((i) => i.category)))

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-stone-500 text-sm uppercase tracking-widest font-semibold mb-3">Ukrainian Kitchen · Coimbra</p>
          <h1 className="text-stone-900 font-serif text-5xl font-bold mb-4">Our Menu</h1>
          <p className="text-stone-500 text-base max-w-xl mx-auto leading-relaxed">
            Handcrafted daily by Ukrainian women at the heart of Coimbra&apos;s Municipal Market.
            Authentic recipes, local ingredients.
          </p>
        </div>

        {/* Category sections */}
        {categories.map((cat) => (
          <section key={cat} className="mb-14">
            <h2 className="text-stone-800 font-serif text-2xl font-bold mb-6 pb-2 border-b border-stone-200">
              {cat}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems.filter((i) => i.category === cat).map((item) => (
                <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
                  <div className="relative aspect-[4/3]">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-bold text-stone-900 text-base">{item.name}</h3>
                      <span className="font-bold text-stone-900 text-base shrink-0">€{item.price.toFixed(2)}</span>
                    </div>
                    <p className="text-stone-500 text-sm leading-relaxed">{item.description}</p>
                    {item.tags && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {item.tags.map((t: string) => (
                          <span key={t} className="text-[10px] font-semibold bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Order CTA */}
        <div className="mt-16 bg-stone-900 rounded-3xl p-10 text-center">
          <h2 className="text-white font-serif text-3xl font-bold mb-3">Ready to Order?</h2>
          <p className="text-stone-400 mb-6">Order for delivery or come find us at the market Tue–Sat, 12h–15h.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://caferynok-delivery.lovable.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-stone-900 font-bold px-8 py-3 rounded-full text-sm transition-all"
            >
              <ShoppingCart size={16} />
              Order Delivery
            </a>
            <Link
              href="/"
              className="flex items-center gap-2 border border-stone-600 hover:border-stone-400 text-stone-300 font-semibold px-8 py-3 rounded-full text-sm transition-all"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}