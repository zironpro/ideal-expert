import CtaSection from "@/feature/home/sections/cta-section";

export default function PrivacyPage() {
	return (
		<main className="min-h-screen bg-white pt-24 pb-16">
			<div className="container mx-auto px-4 md:px-8 max-w-4xl">
				<h1 className="text-4xl font-bold mb-8 text-foreground">Privacy Policy</h1>
				<div className="prose prose-slate max-w-none text-muted-foreground space-y-6">
					<p className="font-semibold mb-6">Effective Date: August 31, 2026</p>
					
					<p>
						Welcome to Ideal Expert Cargo LLC ("Company," "we," "us," or "our"). We are committed to protecting your personal data and respecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website (www.idealexpert.ae) and use our logistics, freight forwarding, and customs clearance services.
					</p>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">1. Information We Collect</h2>
					<p>
						We may collect several types of information from and about users of our services, including:
					</p>
					<ul className="list-disc pl-6 space-y-2 mt-4">
						<li><strong>Personal Data:</strong> Name, email address, postal address, phone number, and identification documents required for customs and shipping purposes.</li>
						<li><strong>Business Data:</strong> Company name, tax identification numbers, commercial invoices, and billing details.</li>
						<li><strong>Shipment Data:</strong> Details regarding cargo, origin and destination addresses, and tracking information.</li>
						<li><strong>Usage Data:</strong> Information about how you interact with our website, including IP addresses, browser types, and usage patterns.</li>
					</ul>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">2. How We Use Your Information</h2>
					<p>
						We use the information we collect for various business purposes, including to:
					</p>
					<ul className="list-disc pl-6 space-y-2 mt-4">
						<li>Provide, operate, and maintain our freight and logistics services.</li>
						<li>Process transactions, issue quotes, and send related information, including invoices and shipping documents.</li>
						<li>Communicate with you regarding updates, customer support, and administrative messages.</li>
						<li>Ensure compliance with international shipping regulations, customs laws, and security protocols.</li>
						<li>Improve our website, services, and overall customer experience.</li>
					</ul>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">3. Information Sharing and Disclosure</h2>
					<p>
						We do not sell your personal data. We may share your information only in the following circumstances:
					</p>
					<ul className="list-disc pl-6 space-y-2 mt-4">
						<li><strong>Service Providers:</strong> We share data with trusted third-party partners (e.g., shipping lines, airlines, customs authorities, and local transport agents) necessary to fulfill your logistics requests.</li>
						<li><strong>Legal Obligations:</strong> We may disclose information if required to do so by law or in response to valid requests by public authorities (e.g., customs agencies, border protection).</li>
						<li><strong>Business Transfers:</strong> In connection with any merger, sale of company assets, or acquisition of all or a portion of our business.</li>
					</ul>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">4. Data Security</h2>
					<p>
						We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, please note that no electronic transmission over the internet or information storage technology can be guaranteed to be 100% secure.
					</p>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">5. Data Retention</h2>
					<p>
						We will only retain your personal information for as long as necessary to fulfill the purposes we collected it for, including for the purposes of satisfying any legal, accounting, shipping, or reporting requirements.
					</p>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">6. Your Data Protection Rights</h2>
					<p>
						Depending on your location, you may have rights regarding your personal data, including the right to request access, correction, or deletion of your personal data. To exercise these rights, please contact us using the information provided below.
					</p>

					<h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">7. Contact Us</h2>
					<p>
						If you have questions or comments about this Privacy Policy, or if you would like to exercise your rights, please contact us at:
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
