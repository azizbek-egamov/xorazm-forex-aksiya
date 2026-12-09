import PromoHeader from "@/components/promo/PromoHeader"
import PromoHero from "@/components/promo/PromoHero"
import PrizesStripSection from "@/components/promo/PrizesStripSection"
import HolidayCoursesSection from "@/components/promo/HolidayCoursesSection"
import PromoPropSection from "@/components/promo/PromoPropSection"
import GrandNewYearHubSection from "@/components/promo/GrandNewYearHubSection"
import PromoFooter from "@/components/promo/PromoFooter"
import FloatingLeadBar from "@/components/promo/FloatingLeadBar"
import { PromoProvider } from "@/components/promo/PromoContext"

export default function PromoHomePage() {
  return (
    <PromoProvider>
      <main className="gala-canvas min-h-screen overflow-x-clip">
        <PromoHeader />
        <PromoHero />
        <PrizesStripSection />
        <HolidayCoursesSection />
        <PromoPropSection />
        <GrandNewYearHubSection />
        <PromoFooter />
        <FloatingLeadBar />
      </main>
    </PromoProvider>
  )
}
