import { CtaSection } from "../home/sections";
import QuoteFormSection from "./sections/quote-form-section";
import QuoteHero from "./sections/quote-hero";
import QuoteServicesBanner from "./sections/quote-services-banner";

export default function QuotePage() {
	return (
		<main className="min-h-screen bg-[#FAF9F6]">
			<QuoteHero />
			<QuoteFormSection />
			<QuoteServicesBanner />
			<CtaSection />
		</main>
	);
}
