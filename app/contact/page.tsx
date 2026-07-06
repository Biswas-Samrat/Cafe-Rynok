// "use client"

// import Image from "next/image"
// import Link from "next/link"
// import { ArrowLeft, MapPin, Clock, Phone, Mail } from "lucide-react"

// export default function ContactPage() {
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
//             <span className="font-bold text-stone-900">Contact Us</span>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-4xl mx-auto px-6 py-12">
//         <div className="text-center mb-12">
//           <p className="text-stone-500 text-sm uppercase tracking-widest font-semibold mb-3">Get in Touch</p>
//           <h1 className="text-stone-900 font-serif text-5xl font-bold mb-4">Contact</h1>
//           <p className="text-stone-500 text-base max-w-xl mx-auto leading-relaxed">
//             Have a question about our menu, events, or delivery? We&apos;d love to hear from you.
//           </p>
//         </div>

//         <div className="grid sm:grid-cols-2 gap-6 mb-12">
//           {[
//             { icon: MapPin, label: "Location", value: "Mercado Municipal de Coimbra, Portugal", color: "bg-yellow-400" },
//             { icon: Clock, label: "Opening Hours", value: "Tuesday to Saturday · 12h–15h", color: "bg-yellow-400" },
//             { icon: Phone, label: "Phone / WhatsApp", value: "+351 XXX XXX XXX", color: "bg-yellow-400" },
//             { icon: Mail, label: "Email", value: "hello@caferynok.pt", color: "bg-yellow-400" },
//           ].map((c) => (
//             <div key={c.label} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 flex items-start gap-4">
//               <div className={`${c.color} w-11 h-11 rounded-xl flex items-center justify-center shrink-0`}>
//                 <c.icon size={20} className="text-stone-900" />
//               </div>
//               <div>
//                 <p className="text-stone-500 text-xs font-semibold uppercase tracking-widest mb-1">{c.label}</p>
//                 <p className="text-stone-900 font-semibold">{c.value}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Social Links */}
//         <div className="bg-stone-900 rounded-3xl p-10 text-center">
//           <h2 className="text-white font-serif text-3xl font-bold mb-3">Follow Our Journey</h2>
//           <p className="text-stone-400 mb-6">Stay updated with our daily specials, events, and Ukrainian food stories.</p>
//           <div className="flex flex-wrap justify-center gap-4">
//             <a
//               href="https://instagram.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="bg-stone-800 hover:bg-stone-700 text-white font-semibold px-6 py-3 rounded-full text-sm transition-all border border-stone-700"
//             >
//               Instagram @caferynok
//             </a>
//             <a
//               href="https://facebook.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="bg-stone-800 hover:bg-stone-700 text-white font-semibold px-6 py-3 rounded-full text-sm transition-all border border-stone-700"
//             >
//               Facebook · Café Rynok
//             </a>
//             <a
//               href="https://caferynok-delivery.lovable.app"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="bg-yellow-400 hover:bg-yellow-300 text-stone-900 font-bold px-6 py-3 rounded-full text-sm transition-all"
//             >
//               Order Delivery
//             </a>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
"use client"

import { MapPin, Clock, Phone, Mail } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <p className="text-stone-500 text-sm uppercase tracking-widest font-semibold mb-3">Get in Touch</p>
          <h1 className="text-stone-900 font-serif text-5xl font-bold mb-4">Contact</h1>
          <p className="text-stone-500 text-base max-w-xl mx-auto leading-relaxed">
            Have a question about our menu, events, or delivery? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {[
            { icon: MapPin, label: "Location", value: "Mercado Municipal de Coimbra, Portugal", color: "bg-yellow-400" },
            { icon: Clock, label: "Opening Hours", value: "Tuesday to Saturday · 12h–15h", color: "bg-yellow-400" },
            { icon: Phone, label: "Phone / WhatsApp", value: "+351 XXX XXX XXX", color: "bg-yellow-400" },
            { icon: Mail, label: "Email", value: "hello@caferynok.pt", color: "bg-yellow-400" },
          ].map((c) => (
            <div key={c.label} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 flex items-start gap-4">
              <div className={`${c.color} w-11 h-11 rounded-xl flex items-center justify-center shrink-0`}>
                <c.icon size={20} className="text-stone-900" />
              </div>
              <div>
                <p className="text-stone-500 text-xs font-semibold uppercase tracking-widest mb-1">{c.label}</p>
                <p className="text-stone-900 font-semibold">{c.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="bg-stone-900 rounded-3xl p-10 text-center">
          <h2 className="text-white font-serif text-3xl font-bold mb-3">Follow Our Journey</h2>
          <p className="text-stone-400 mb-6">Stay updated with our daily specials, events, and Ukrainian food stories.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-stone-800 hover:bg-stone-700 text-white font-semibold px-6 py-3 rounded-full text-sm transition-all border border-stone-700"
            >
              Instagram @caferynok
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-stone-800 hover:bg-stone-700 text-white font-semibold px-6 py-3 rounded-full text-sm transition-all border border-stone-700"
            >
              Facebook · Café Rynok
            </a>
            <a
              href="https://caferynok-delivery.lovable.app"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-400 hover:bg-yellow-300 text-stone-900 font-bold px-6 py-3 rounded-full text-sm transition-all"
            >
              Order Delivery
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}