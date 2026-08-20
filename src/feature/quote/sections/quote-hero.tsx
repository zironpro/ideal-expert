"use client";

import Image from "next/image";

import { CheckCircle2, Clock, FileText, Globe } from "lucide-react";

export function QuoteHero() {
	const features = [
		{
			icon: Clock,
			title: "Quick & Easy",
			description: "Get a quote in less than a minute",
		},
		{
			icon: FileText,
			title: "Transparent Pricing",
			description: "No hidden charges, what you see is what you pay",
		},
		{
			icon: CheckCircle2,
			title: "Reliable Service",
			description: "Trusted by businesses worldwide",
		},
		{
			icon: Globe,
			title: "Global Reach",
			description: "Shipping to over 120+ countries",
		},
	];

	return (
		<section className="relative flex w-full flex-col items-center justify-center overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-20">
			{/* Drawn Map Background Layer */}
			<div className="absolute inset-0 z-0 opacity-15">
				<Image
					alt="World Map Background"
					className="object-cover object-center"
					fill
					priority
					src="/images/world-map.png"
				/>
			</div>
			<div className="container relative z-10 flex flex-col items-center justify-center text-center">
				{/* Hero Content */}
				<div className="flex max-w-3xl flex-col items-center">
					<h1 className="mb-6 font-medium text-4xl text-brand-navy leading-tight sm:text-5xl lg:text-7xl">
						Your Freight Quote, <br />
						Delivered <span className="text-brand-gold">Instantly.</span>
					</h1>
					<p className="mb-16 max-w-lg text-gray-600 text-lg leading-relaxed sm:text-xl">
						Provide a few details about your shipment and get a quick estimate
						tailored to your needs.
					</p>

					{/* Features Grid */}
					<div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-10 md:grid-cols-4 md:gap-12">
						{features.map((feature, idx) => (
							<div
								className="flex flex-col items-center gap-4 text-center"
								key={idx}
							>
								<div className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-gold/30 bg-white shadow-sm">
									<feature.icon
										className="h-5 w-5 text-brand-gold"
										strokeWidth={2}
									/>
								</div>
								<div className="flex flex-col items-center">
									<h4 className="mb-2 font-bold text-base text-brand-navy sm:text-lg">
										{feature.title}
									</h4>
									<p className="max-w-[220px] text-gray-500 text-sm leading-relaxed sm:text-base">
										{feature.description}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

export default QuoteHero;
