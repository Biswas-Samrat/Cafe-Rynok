// "use client"

// import Image from "next/image"
// import Link from "next/link"
// import { ArrowLeft, ShoppingCart, Clock, MapPin, Truck, Package, Snowflake } from "lucide-react"

// export default function DeliveryPage() {
//   return (
//     <div className="min-h-screen bg-stone-50">
//       <div className="bg-white border-b border-stone-200 sticky top-0 z-40">
//         <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">
//           <Link href="/" className="flex items-center gap-2 text-stone-600 hover:text-stone-900 text-sm font-medium transition-colors">
//             <ArrowLeft size={16} />
//             Back to Home
//           </Link>
//           <div className="h-4 w-px bg-stone-300" />
//           <div className="flex items-center gap-2">
//             <Image src="/images/cafe-rynok-logo.png" alt="Café Rynok" width={32} height={32} className="rounded-full" />
//             <span className="font-bold text-stone-900">Order & Delivery</span>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-4xl mx-auto px-6 py-12">
//         <div className="text-center mb-12">
//           <p className="text-stone-500 text-sm uppercase tracking-widest font-semibold mb-3">Get It Delivered</p>
//           <h1 className="text-stone-900 font-serif text-5xl font-bold mb-4">Order Delivery</h1>
//           <p className="text-stone-500 text-base max-w-xl mx-auto leading-relaxed">
//             Authentic Ukrainian food delivered to your door. Fresh or frozen options available for all of Coimbra.
//           </p>
//         </div>

//         {/* Big CTA */}
//         <div className="bg-stone-900 rounded-3xl p-10 text-center mb-12">
//           <div className="relative w-20 h-20 mx-auto mb-6">
//             <Image src="/images/cafe-rynok-logo.png" alt="Café Rynok" fill className="object-contain" />
//           </div>
//           <h2 className="text-white font-serif text-3xl font-bold mb-3">Order Now</h2>
//           <p className="text-stone-400 mb-6">Visit our delivery platform to place your order. Fresh and frozen options available.</p>
//           <a
//             href="https://caferynok-delivery.lovable.app"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-stone-900 font-bold px-10 py-4 rounded-full text-base transition-all hover:shadow-lg"
//           >
//             <ShoppingCart size={18} />
//             Go to Delivery Platform
//           </a>
//         </div>

//         {/* How it works */}
//         <div className="grid sm:grid-cols-3 gap-6 mb-12">
//           {[
//             { icon: Package, title: "Choose your dishes", desc: "Browse our full menu of Ukrainian classics — varenyky, borscht, holubtsy, and more." },
//             { icon: Truck, title: "We deliver to you", desc: "Orders delivered across Coimbra. Fresh same-day or frozen for your freezer." },
//             { icon: Snowflake, title: "Frozen options", desc: "Order frozen varenyky and other dishes to cook at home whenever you want." },
//           ].map((step) => (
//             <div key={step.title} className="bg-white rounded-2xl border border-stone-100 p-6 text-center shadow-sm">
//               <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center mx-auto mb-4">
//                 <step.icon size={22} className="text-stone-900" />
//               </div>
//               <h3 className="font-bold text-stone-900 mb-2">{step.title}</h3>
//               <p className="text-stone-500 text-sm leading-relaxed">{step.desc}</p>
//             </div>
//           ))}
//         </div>

//         {/* Visit in person */}
//         <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8">
//           <h2 className="text-stone-900 font-bold text-xl mb-4">Prefer to visit us?</h2>
//           <div className="flex flex-col sm:flex-row gap-6">
//             <div className="flex items-start gap-3">
//               <MapPin size={20} className="text-yellow-500 mt-0.5 shrink-0" />
//               <div>
//                 <p className="font-semibold text-stone-800">Mercado Municipal de Coimbra</p>
//                 <p className="text-stone-500 text-sm">Coimbra, Portugal</p>
//               </div>
//             </div>
//             <div className="flex items-start gap-3">
//               <Clock size={20} className="text-yellow-500 mt-0.5 shrink-0" />
//               <div>
//                 <p className="font-semibold text-stone-800">Tuesday to Saturday</p>
//                 <p className="text-stone-500 text-sm">12h–15h (lunch service only)</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

"use client"

import Image from "next/image"
import { ShoppingCart, Clock, MapPin, Truck, Package, Snowflake } from "lucide-react"

export default function DeliveryPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <p className="text-stone-500 text-sm uppercase tracking-widest font-semibold mb-3">Get It Delivered</p>
          <h1 className="text-stone-900 font-serif text-5xl font-bold mb-4">Order Delivery</h1>
          <p className="text-stone-500 text-base max-w-xl mx-auto leading-relaxed">
            Authentic Ukrainian food delivered to your door. Fresh or frozen options available for all of Coimbra.
          </p>
        </div>

        {/* Big CTA */}
        <div className="bg-stone-900 rounded-3xl p-10 text-center mb-12">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <Image src="/images/cafe-rynok-logo.png" alt="Café Rynok" fill className="object-contain" />
          </div>
          <h2 className="text-white font-serif text-3xl font-bold mb-3">Order Now</h2>
          <p className="text-stone-400 mb-6">Visit our delivery platform to place your order. Fresh and frozen options available.</p>
          <a
            href="https://caferynok-delivery.lovable.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-stone-900 font-bold px-10 py-4 rounded-full text-base transition-all hover:shadow-lg"
          >
            <ShoppingCart size={18} />
            Go to Delivery Platform
          </a>
        </div>

        {/* How it works */}
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Package, title: "Choose your dishes", desc: "Browse our full menu of Ukrainian classics — varenyky, borscht, holubtsy, and more." },
            { icon: Truck, title: "We deliver to you", desc: "Orders delivered across Coimbra. Fresh same-day or frozen for your freezer." },
            { icon: Snowflake, title: "Frozen options", desc: "Order frozen varenyky and other dishes to cook at home whenever you want." },
          ].map((step) => (
            <div key={step.title} className="bg-white rounded-2xl border border-stone-100 p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center mx-auto mb-4">
                <step.icon size={22} className="text-stone-900" />
              </div>
              <h3 className="font-bold text-stone-900 mb-2">{step.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Visit in person */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8">
          <h2 className="text-stone-900 font-bold text-xl mb-4">Prefer to visit us?</h2>
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex items-start gap-3">
              <MapPin size={20} className="text-yellow-500 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-stone-800">Mercado Municipal de Coimbra</p>
                <p className="text-stone-500 text-sm">Coimbra, Portugal</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={20} className="text-yellow-500 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-stone-800">Tuesday to Saturday</p>
                <p className="text-stone-500 text-sm">12h–15h (lunch service only)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
