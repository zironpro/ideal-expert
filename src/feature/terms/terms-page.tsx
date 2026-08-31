import CtaSection from "@/feature/home/sections/cta-section";

export default function TermsPage() {
	return (
		<main className="min-h-screen bg-white pt-24 pb-16">
			<div className="container mx-auto px-4 md:px-8 max-w-4xl">
				<h1 className="text-4xl font-bold mb-8 text-foreground">Terms & Conditions</h1>
				<div className="prose prose-slate max-w-none text-muted-foreground space-y-6">
					<p className="font-semibold mb-6">Effective Date: August 31, 2026</p>

					<p>
						These Terms and Conditions ("Terms") govern your access to and use of the website (www.idealexpert.ae) and the logistics, freight forwarding, and customs clearance services provided by Ideal Expert Cargo LLC ("Company," "we," "us," or "our"). By accessing our website or utilizing our services, you agree to be bound by these Terms.
					</p>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">1. Scope of Services</h2>
					<p>
						Ideal Expert Cargo LLC operates as a freight forwarder and logistics provider. We facilitate the transportation of cargo via air, sea, and land, and provide ancillary services including customs brokerage and documentation support. We act as an agent on behalf of the customer to arrange transportation with third-party carriers.
					</p>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">2. Customer Obligations</h2>
					<p>
						As a customer, you agree to:
					</p>
					<ul className="list-disc pl-6 space-y-2 mt-4">
						<li>Provide accurate, complete, and timely information regarding the cargo, including weight, dimensions, and contents.</li>
						<li>Ensure that the cargo is properly packed, marked, and prepared for safe transportation.</li>
						<li>Comply with all applicable laws, customs regulations, and international trade restrictions.</li>
						<li>Not tender any prohibited, illegal, or undisclosed dangerous goods. Dangerous goods must be explicitly declared and accompanied by appropriate documentation.</li>
					</ul>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">3. Quotations and Pricing</h2>
					<p>
						Quotations provided by the Company are based on the information provided by the customer and the tariffs, exchange rates, and freight rates valid at the time of quotation. Quotations are subject to change without notice due to fluctuations in carrier rates, fuel surcharges, or statutory fees. Additional charges (e.g., demurrage, detention, customs duties, or storage) incurred during transit are the responsibility of the customer.
					</p>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">4. Insurance</h2>
					<p>
						<strong>The Company does not automatically insure cargo.</strong> Unless explicitly agreed upon in writing and a specific insurance policy is purchased through the Company, the customer is solely responsible for obtaining adequate insurance coverage for their goods against loss, damage, or delay during transit.
					</p>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">5. Limitation of Liability</h2>
					<p>
						To the maximum extent permitted by applicable law, Ideal Expert Cargo LLC's liability for loss, damage, or delay is strictly limited. The Company shall not be liable for:
					</p>
					<ul className="list-disc pl-6 space-y-2 mt-4">
						<li>Acts of God, natural disasters, war, strikes, or civil unrest (Force Majeure).</li>
						<li>Delays caused by customs authorities, port congestion, or carrier operational issues.</li>
						<li>Indirect, consequential, or punitive damages, including loss of profit or loss of market.</li>
					</ul>
					<p className="mt-4">
						The liability of third-party carriers is governed by their respective bills of lading, airway bills, and international conventions (e.g., Montreal Convention, Hague-Visby Rules).
					</p>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">6. Indemnification</h2>
					<p>
						You agree to indemnify, defend, and hold harmless Ideal Expert Cargo LLC, its officers, directors, employees, and agents from any claims, liabilities, damages, and expenses (including legal fees) arising from your breach of these Terms, non-compliance with applicable laws, or inaccuracies in cargo declaration.
					</p>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">7. Governing Law and Jurisdiction</h2>
					<p>
						These Terms shall be governed by and construed in accordance with the laws of the United Arab Emirates, specifically the Emirate of Dubai. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of Dubai.
					</p>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">8. Modifications</h2>
					<p>
						We reserve the right to modify these Terms at any time. Updated Terms will be posted on our website, and continued use of our services constitutes acceptance of the modified Terms.
					</p>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">9. Contact Us</h2>
					<p>
						For any questions regarding these Terms & Conditions, please contact us at:
					</p>
					<div className="mt-4 p-6 bg-gray-50 rounded-xl border border-gray-100">
						<p className="font-semibold text-foreground">Ideal Expert Cargo LLC</p>
						<p>Dubai, UAE</p>
						<p>Email: <a href="mailto:info@idealexpert.ae" className="text-brand-gold hover:underline">info@idealexpert.ae</a></p>
						<p>Phone: +971 50 754 8488</p>
					</div>
				</div>
			</div>
			<div className="mt-16">
				<CtaSection />
			</div>
		</main>
	);
}
