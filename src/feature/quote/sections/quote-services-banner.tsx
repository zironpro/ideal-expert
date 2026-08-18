import { FileText, Plane, Ship, Truck } from "lucide-react";

export function QuoteServicesBanner() {
	const services = [
		{
			icon: Plane,
			title: "Air Freight",
			description: "Fast and reliable air cargo solutions worldwide.",
		},
		{
			icon: Ship,
			title: "Sea Freight",
			description: "Cost-effective ocean freight for all shipment sizes.",
		},
		{
			icon: Truck,
			title: "Land Freight",
			description: "Safe and efficient road & rail transport.",
		},
		{
			icon: FileText,
			title: "Customs & More",
			description: "Customs clearance, documentation and additional services.",
		},
	];

	return (
		<section className="border-y border-gray-200 bg-white py-12">
			<div className="container">
				<h3 className="mb-10 text-center font-bold text-2xl text-brand-navy sm:text-3xl">
					We Provide Quotes For All Your Freight Needs
				</h3>
				<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-gray-100">
					{services.map((service, idx) => (
						<div key={idx} className="flex items-start gap-4 lg:px-6">
							<service.icon
								className="h-8 w-8 shrink-0 text-brand-gold"
								strokeWidth={1.5}
							/>
							<div className="flex flex-col">
								<h4 className="mb-1 font-bold text-brand-navy text-base sm:text-lg">
									{service.title}
								</h4>
								<p className="text-gray-500 text-sm leading-relaxed sm:text-base">
									{service.description}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default QuoteServicesBanner;
