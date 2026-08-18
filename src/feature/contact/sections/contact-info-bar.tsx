import Link from "next/link";

import { Globe, Headset, Mail, MapPin, Phone } from "lucide-react";

export function ContactInfoBar() {
	const infoItems = [
		{
			icon: MapPin,
			title: "Our Location",
			description: "Office 2104, HDS Business Center, JLT, Dubai, UAE",
			link: { text: "View on Map", url: "#map" },
		},
		{
			icon: Phone,
			title: "Phone",
			description: "+971 4 123 4567\nMon - Sat | 9:00 AM - 6:00 PM",
		},
		{
			icon: Mail,
			title: "Email",
			description: "info@idealexpertcargo.com\nWe reply within 24 hours",
		},
		{
			icon: Globe,
			title: "Website",
			description: "www.idealexpertcargo.com\nVisit our website",
		},
		{
			icon: Headset,
			title: "Support (24/7)",
			description: "+971 52 987 6543\nRound-the-clock support",
		},
	];

	return (
		<section className="relative z-30 px-4 pt-16 md:px-6 md:pt-24">
			<div className="container mx-auto">
				<div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl lg:p-8">
					<div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-gray-100">
						{infoItems.map((item, index) => (
							<div className="flex flex-col gap-4 lg:px-6" key={index}>
								<div className="flex items-center gap-4">
									<div className="text-brand-gold">
										<item.icon
											className="h-6 w-6 sm:h-8 sm:w-8"
											strokeWidth={1.5}
										/>
									</div>
									<h4 className="font-bold text-brand-navy text-base sm:text-lg">
										{item.title}
									</h4>
								</div>
								<div className="flex h-full flex-col justify-between">
									<p className="mb-2 whitespace-pre-line text-gray-500 text-sm leading-relaxed sm:text-base">
										{item.description}
									</p>
									{item.link && (
										<Link
											className="group mt-auto flex items-center gap-2 font-semibold text-brand-gold text-sm hover:text-brand-gold-dark"
											href={item.link.url}
										>
											{item.link.text}
											<span className="transition-transform group-hover:translate-x-1">
												&rarr;
											</span>
										</Link>
									)}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

export default ContactInfoBar;
