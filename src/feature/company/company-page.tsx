import CtaSection from "@/feature/home/sections/cta-section";

import CompanyHero from "./sections/company-hero";
import MissionVision from "./sections/mission-vision";
import OurJourney from "./sections/our-journey";
import OurLeadership from "./sections/our-leadership";

export default function CompanyPage() {
	return (
		<main className="min-h-screen bg-white">
			<CompanyHero />
			<MissionVision />
			<OurJourney />
			{/* <OurLeadership /> */}
			<CtaSection />
		</main>
	);
}
