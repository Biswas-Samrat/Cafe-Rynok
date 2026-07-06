// 'use client'

// import { AppProvider } from '@/lib/context'
// import DemoControlBar from '@/components/DemoControlBar'
// import Header from '@/components/Header'
// import CartDrawer from '@/components/CartDrawer'
// import HeroSection from '@/components/hero/HeroSection'
// import MenuSection from '@/components/menu/MenuSection'
// import DeliveryInfo from '@/components/DeliveryInfo'
// import CulturalHappenings from '@/components/CulturalHappenings'
// import Footer from '@/components/Footer'

// export default function Home() {
//   return (
//     <AppProvider>
//       <DemoControlBar />
//       <Header />
//       <CartDrawer />
//       <main>
//         <HeroSection />
//         <MenuSection />
//         <DeliveryInfo />
//         <CulturalHappenings />
//       </main>
//       <Footer />
//     </AppProvider>
//   )
// }


'use client'

import HeroSection from '@/components/hero/HeroSection'
import MenuSection from '@/components/menu/MenuSection'
import DeliveryInfo from '@/components/DeliveryInfo'
import CulturalHappenings from '@/components/CulturalHappenings'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <MenuSection />
      <DeliveryInfo />
      <CulturalHappenings />
    </main>
  )
}