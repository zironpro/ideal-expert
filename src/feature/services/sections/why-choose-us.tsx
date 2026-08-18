"use client";

import Image from "next/image";

const features = [
	{
		title: "Global Network",
		description:
			"Strong partnerships and offices worldwide to serve you better.",
		image: "/images/global-network.png",
	},
	{
		title: "Real-Time Visibility",
		description:
			"Track shipments and get real-time updates with complete transparency.",
		image: "/images/real-time-visibility.png",
	},
	{
		title: "Performance Driven",
		description:
			"Data-driven decisions and continuous improvement for better results.",
		image: "/images/performance-driven.png",
	},
	{
		title: "Built on Trust",
		description:
			"Long-term relationships through integrity, reliability and care.",
		image: "/images/built-on-trust.png",
	},
];

export function WhyChooseUs() {
	return (
		<section className="bg-white py-16 md:py-24">
			<div className="container">
				{/* Section Header */}
				<div className="mx-auto mb-16 max-w-3xl text-center">
					<h3 className="mb-3 font-bold text-brand-gold text-sm uppercase tracking-widest">
						WHY CHOOSE IDEAL
					</h3>
					<h2 className="font-bold text-3xl text-brand-navy leading-tight sm:text-4xl md:text-5xl">
						Beyond Shipping, We Deliver Value
					</h2>
				</div>

				{/* Features Grid */}
				<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
					{features.map((feature, index) => (
						<div
							className="group flex flex-col items-center rounded-[1.5rem] border border-gray-100 bg-white p-8 text-center shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_8px_30px_-10px_rgba(0,0,0,0.1)]"
							key={index}
						>
							<div className="relative mb-8 h-32 w-full transition-transform duration-500 group-hover:scale-105 sm:h-40">
								<Image
									alt={feature.title}
									className="object-contain"
									fill
									src={feature.image}
								/>
							</div>
							<h4 className="mb-4 font-bold text-brand-gold text-base sm:text-lg">
								{feature.title}
							</h4>
							<p className="text-gray-500 text-sm leading-relaxed sm:text-base">
								{feature.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default WhyChooseUs;
