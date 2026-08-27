import CtaSection from "@/feature/home/sections/cta-section";

export default function PrivacyPage() {
	return (
		<main className="min-h-screen bg-white pt-24 pb-16">
			<div className="container mx-auto px-4 md:px-8 max-w-4xl">
				<h1 className="text-4xl font-bold mb-8 text-foreground">Privacy Policy</h1>
				<div className="prose prose-slate max-w-none text-muted-foreground space-y-6">
					<p>
						Welcome to Ideal Expert Cargo LLC's Privacy Policy. This policy describes how we collect, use, and handle your personal information when you use our website and services.
					</p>
					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">1. Information We Collect</h2>
					<p>
						We may collect personal information such as your name, email address, phone number, and any other details you provide when you contact us, request a quote, or use our services.
					</p>
					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">2. How We Use Information</h2>
					<p>
						We use your information to provide, maintain, and improve our logistics and freight services, respond to your inquiries, and send you updates or administrative messages.
					</p>
					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">3. Data Security</h2>
					<p>
						We implement reasonable security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.
					</p>
					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">4. Contact Us</h2>
					<p>
						If you have any questions about this Privacy Policy, please contact us at Info@idealexpert.ae.
					</p>
				</div>
			</div>
			<div className="mt-16">
				<CtaSection />
			</div>
		</main>
	);
}
