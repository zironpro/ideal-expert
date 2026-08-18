import CtaSection from "@/feature/home/sections/cta-section";

import ContactFormSection from "./sections/contact-form-section";
import ContactHero from "./sections/contact-hero";
import ContactInfoBar from "./sections/contact-info-bar";
import ContactMap from "./sections/contact-map";

export default function ContactPage() {
	return (
		<main className="min-h-screen bg-[#FAF9F6]">
			<ContactHero />
			<ContactInfoBar />
			<ContactFormSection />
			<ContactMap />
			<CtaSection />
		</main>
	);
}
