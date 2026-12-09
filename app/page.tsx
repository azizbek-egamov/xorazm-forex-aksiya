import PromoHeader from "@/components/promo/PromoHeader"
import PromoHero from "@/components/promo/PromoHero"
import HolidayCoursesSection from "@/components/promo/HolidayCoursesSection"
import PromoPropSection from "@/components/promo/PromoPropSection"
import PromoFooter from "@/components/promo/PromoFooter"
import FloatingLeadBar from "@/components/promo/FloatingLeadBar"
import { PromoProvider } from "@/components/promo/PromoContext"

export default function PromoHomePage() {
  return (
    <PromoProvider>
      <main className="min-h-screen overflow-x-clip">
        <PromoHeader />
        <PromoHero />
        <HolidayCoursesSection />
        <PromoPropSection />
        <PromoFooter />
        <FloatingLeadBar />
      </main>
    </PromoProvider>
  )
}
