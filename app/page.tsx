import PromoHeader from "@/components/promo/PromoHeader"
import PromoHero from "@/components/promo/PromoHero"
import ValueComparisonSection from "@/components/promo/ValueComparisonSection"
import PromoPropSection from "@/components/promo/PromoPropSection"
import HolidayCoursesSection from "@/components/promo/HolidayCoursesSection"
import FloatingLeadBar from "@/components/promo/FloatingLeadBar"
import LiveActivityToast from "@/components/promo/LiveActivityToast"
import { PromoProvider } from "@/components/promo/PromoContext"
import {
  ContactSection,
  FinalUrgencyBanner,
  Footer,
  PromoFaqSection,
  TrustAndProofSection,
} from "@/components/promo/PromoTrustSections"

export default function PromoHomePage() {
  return (
    <PromoProvider>
      <main className="min-h-screen overflow-x-clip">
        <PromoHeader />
        <PromoHero />
        <ValueComparisonSection />
        <PromoPropSection />
        <HolidayCoursesSection />
        <TrustAndProofSection />
        <PromoFaqSection />
        <FinalUrgencyBanner />
        <ContactSection />
        <Footer />
        <LiveActivityToast />
        <FloatingLeadBar />
      </main>
    </PromoProvider>
  )
}
