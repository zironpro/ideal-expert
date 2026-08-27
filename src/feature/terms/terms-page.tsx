import CtaSection from "@/feature/home/sections/cta-section";

export default function TermsPage() {
	return (
		<main className="min-h-screen bg-white pt-24 pb-16">
			<div className="container mx-auto px-4 md:px-8 max-w-4xl">
				<h1 className="text-4xl font-bold mb-8 text-foreground">Terms & Conditions</h1>
				<div className="prose prose-slate max-w-none text-muted-foreground space-y-6">
					<p>
						Welcome to Ideal Expert Cargo LLC. By accessing and using our website and services, you agree to be bound by the following terms and conditions.
					</p>
					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">1. Services</h2>
					<p>
						Ideal Expert Cargo LLC provides freight forwarding, logistics, and customs clearance services. All services are subject to these terms and the specific agreements established at the time of service booking.
					</p>
					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">2. User Responsibilities</h2>
					<p>
						You agree to provide accurate and complete information when requesting quotes or booking services. You are responsible for ensuring your shipments comply with applicable laws and regulations.
					</p>
					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">3. Limitation of Liability</h2>
					<p>
						Ideal Expert Cargo LLC shall not be liable for any indirect, incidental, or consequential damages arising out of the use of our services or website, except as mandated by applicable law.
					</p>
					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">4. Changes to Terms</h2>
					<p>
						We reserve the right to modify these terms at any time. Any changes will be posted on this page and will become effective immediately upon posting.
					</p>
				</div>
			</div>
			<div className="mt-16">
				<CtaSection />
			</div>
		</main>
	);
}
