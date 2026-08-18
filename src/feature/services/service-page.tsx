import CtaSection from "@/feature/home/sections/cta-section"
import LogisticsServices from "./sections/logistics-services"
import ServiceHero from "./sections/service-hero"
import WhyChooseUs from "./sections/why-choose-us"

export default function ServicePage() {
  return (
    <main>
      <ServiceHero />
      <LogisticsServices />
      <WhyChooseUs />
      <CtaSection />
    </main>
  )
}
