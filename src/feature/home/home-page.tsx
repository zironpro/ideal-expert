import {
	CtaSection,
	FeaturesSection,
	HeroSection,
	HowWeWorkSection,
	ServicesSection,
	WhyChooseUsSection,
} from "./sections";

export function HomePage() {
	return (
		<div className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-brand-navy selection:text-white">
			<main className="flex flex-col gap-6 sm:gap-10">
				<HeroSection />
				<WhyChooseUsSection />
				<FeaturesSection />
				<ServicesSection />
				<HowWeWorkSection />
				<CtaSection />
			</main>
		</div>
	);
}
