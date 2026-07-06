// "use client"

// import Image from "next/image"
// import Link from "next/link"
// import { ArrowLeft, Calendar, MapPin, Clock } from "lucide-react"

// const events = [
//   {
//     date: "Every Tuesday–Saturday",
//     time: "12h–15h",
//     title: "Market Day Lunch",
//     desc: "Join us at Coimbra's Municipal Market for freshly cooked Ukrainian dishes. Borscht, varenyky, and more — made that morning.",
//     location: "Mercado Municipal de Coimbra",
//     tag: "Weekly",
//     color: "bg-yellow-400",
//   },
//   {
//     date: "August 24, 2025",
//     time: "All Day",
//     title: "Ukrainian Independence Day Feast",
//     desc: "A special celebration menu featuring traditional Ukrainian dishes, folk music, and cultural storytelling. Free entry.",
//     location: "Mercado Municipal de Coimbra",
//     tag: "Special",
//     color: "bg-red-400",
//   },
//   {
//     date: "September 6, 2025",
//     time: "14h–17h",
//     title: "Varenyky Workshop",
//     desc: "Learn to make authentic Ukrainian varenyky from scratch. Hands-on cooking class with our chefs. Limited to 12 participants.",
//     location: "Mercado Municipal de Coimbra",
//     tag: "Workshop",
//     color: "bg-sky-400",
//   },
//   {
//     date: "October 1, 2025",
//     time: "12h–15h",
//     title: "Harvest Festival Menu",
//     desc: "A seasonal menu celebrating autumn Ukrainian flavors — mushroom holubtsy, pumpkin soup, and medivnyk honey cake.",
//     location: "Mercado Municipal de Coimbra",
//     tag: "Seasonal",
//     color: "bg-orange-400",
//   },
// ]

// export default function EventsPage() {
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
//             <span className="font-bold text-stone-900">Events & Happenings</span>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-4xl mx-auto px-6 py-12">
//         <div className="text-center mb-12">
//           <p className="text-stone-500 text-sm uppercase tracking-widest font-semibold mb-3">Cultural Events</p>
//           <h1 className="text-stone-900 font-serif text-5xl font-bold mb-4">Events & Happenings</h1>
//           <p className="text-stone-500 text-base max-w-xl mx-auto leading-relaxed">
//             From weekly market lunches to special cultural celebrations — there&apos;s always something happening at Café Rynok.
//           </p>
//         </div>

//         <div className="space-y-6">
//           {events.map((event) => (
//             <div key={event.title} className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
//               <div className="flex flex-col sm:flex-row">
//                 <div className={`${event.color} sm:w-3 shrink-0`} />
//                 <div className="p-6 flex-1">
//                   <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
//                     <div>
//                       <span className={`text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-2 inline-block ${event.color} text-white`}>
//                         {event.tag}
//                       </span>
//                       <h2 className="text-stone-900 font-bold text-xl">{event.title}</h2>
//                     </div>
//                   </div>
//                   <p className="text-stone-600 text-sm leading-relaxed mb-4">{event.desc}</p>
//                   <div className="flex flex-wrap gap-4 text-stone-500 text-xs">
//                     <span className="flex items-center gap-1.5"><Calendar size={13} />{event.date}</span>
//                     <span className="flex items-center gap-1.5"><Clock size={13} />{event.time}</span>
//                     <span className="flex items-center gap-1.5"><MapPin size={13} />{event.location}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="mt-14 bg-stone-900 rounded-3xl p-10 text-center">
//           <h2 className="text-white font-serif text-3xl font-bold mb-3">Stay Updated</h2>
//           <p className="text-stone-400 mb-2">Follow us for the latest events and specials.</p>
//           <p className="text-stone-500 text-sm">Tue–Sat · 12h–15h · Mercado Municipal de Coimbra</p>
//         </div>
//       </div>
//     </div>
//   )
// }

"use client"

import { Calendar, MapPin, Clock } from "lucide-react"

const events = [
  {
    date: "Every Tuesday–Saturday",
    time: "12h–15h",
    title: "Market Day Lunch",
    desc: "Join us at Coimbra's Municipal Market for freshly cooked Ukrainian dishes. Borscht, varenyky, and more — made that morning.",
    location: "Mercado Municipal de Coimbra",
    tag: "Weekly",
    color: "bg-yellow-400",
  },
  {
    date: "August 24, 2025",
    time: "All Day",
    title: "Ukrainian Independence Day Feast",
    desc: "A special celebration menu featuring traditional Ukrainian dishes, folk music, and cultural storytelling. Free entry.",
    location: "Mercado Municipal de Coimbra",
    tag: "Special",
    color: "bg-red-400",
  },
  {
    date: "September 6, 2025",
    time: "14h–17h",
    title: "Varenyky Workshop",
    desc: "Learn to make authentic Ukrainian varenyky from scratch. Hands-on cooking class with our chefs. Limited to 12 participants.",
    location: "Mercado Municipal de Coimbra",
    tag: "Workshop",
    color: "bg-sky-400",
  },
  {
    date: "October 1, 2025",
    time: "12h–15h",
    title: "Harvest Festival Menu",
    desc: "A seasonal menu celebrating autumn Ukrainian flavors — mushroom holubtsy, pumpkin soup, and medivnyk honey cake.",
    location: "Mercado Municipal de Coimbra",
    tag: "Seasonal",
    color: "bg-orange-400",
  },
]

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <p className="text-stone-500 text-sm uppercase tracking-widest font-semibold mb-3">Cultural Events</p>
          <h1 className="text-stone-900 font-serif text-5xl font-bold mb-4">Events & Happenings</h1>
          <p className="text-stone-500 text-base max-w-xl mx-auto leading-relaxed">
            From weekly market lunches to special cultural celebrations — there&apos;s always something happening at Café Rynok.
          </p>
        </div>

        <div className="space-y-6">
          {events.map((event) => (
            <div key={event.title} className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row">
                <div className={`${event.color} sm:w-3 shrink-0`} />
                <div className="p-6 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <span className={`text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-2 inline-block ${event.color} text-white`}>
                        {event.tag}
                      </span>
                      <h2 className="text-stone-900 font-bold text-xl">{event.title}</h2>
                    </div>
                  </div>
                  <p className="text-stone-600 text-sm leading-relaxed mb-4">{event.desc}</p>
                  <div className="flex flex-wrap gap-4 text-stone-500 text-xs">
                    <span className="flex items-center gap-1.5"><Calendar size={13} />{event.date}</span>
                    <span className="flex items-center gap-1.5"><Clock size={13} />{event.time}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={13} />{event.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-stone-900 rounded-3xl p-10 text-center">
          <h2 className="text-white font-serif text-3xl font-bold mb-3">Stay Updated</h2>
          <p className="text-stone-400 mb-2">Follow us for the latest events and specials.</p>
          <p className="text-stone-500 text-sm">Tue–Sat · 12h–15h · Mercado Municipal de Coimbra</p>
        </div>
      </div>
    </div>
  )
}
