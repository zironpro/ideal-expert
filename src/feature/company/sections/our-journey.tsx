"use client";

import React from "react";

import {
	ChevronRight,
	Flag,
	Globe,
	Handshake,
	Lightbulb,
	Rocket,
	ShieldCheck,
	Target,
	Users,
} from "lucide-react";

export function OurJourney() {
	const timeline = [
		{
			icon: Flag,
			title: "Starting Today",
			description:
				"We are launching our operations with dedication and a customer-first approach.",
		},
		{
			icon: Target,
			title: "Building Trust",
			description:
				"Our priority is to earn trust through reliable service, transparency, and strong partnerships.",
		},
		{
			icon: Users,
			title: "Growing Together",
			description:
				"We aim to grow with our clients, supporting their businesses with smart and scalable solutions.",
		},
		{
			icon: Globe,
			title: "Expanding Horizons",
			description:
				"With a global vision, we will connect businesses to new opportunities worldwide.",
		},
		{
			icon: Rocket,
			title: "Creating Impact",
			description:
				"Our goal is to make logistics simpler, faster, and more efficient—delivering real impact for our clients.",
		},
	];

	const features = [
		{
			icon: Rocket,
			title: "Starting Strong",
			description:
				"A new beginning with a clear vision and a strong foundation.",
		},
		{
			icon: Handshake,
			title: "Customer-Focused",
			description: "We put our customers at the center of everything we do.",
		},
		{
			icon: ShieldCheck,
			title: "Reliable & Efficient",
			description:
				"Delivering reliable and efficient solutions you can count on.",
		},
		{
			icon: Lightbulb,
			title: "Innovative Mindset",
			description:
				"Using smart ideas and modern technology to solve logistics challenges.",
		},
		{
			icon: Globe,
			title: "Global Vision",
			description:
				"Building connections and creating opportunities across the world.",
		},
	];

	return (
		<section className="bg-[#FAF9F6] py-10 sm:py-16">
			<div className="container">
				{/* Header */}
				<div className="mx-auto mb-20 max-w-3xl text-center">
					<h3 className="mb-4 font-semibold text-brand-gold text-sm uppercase tracking-widest">
						OUR JOURNEY
					</h3>
					<h2 className="mb-6 font-bold text-3xl text-brand-navy leading-tight sm:text-4xl md:text-5xl">
						Built on Experience. <br className="hidden lg:block" />
						Focused on Excellence.
					</h2>
					<p className="text-gray-600 text-sm leading-relaxed sm:text-base">
						We are an established company with a clear vision and an unwavering
						commitment to our clients.
					</p>
				</div>

				{/* Timeline */}
				<div className="flex flex-col gap-6 sm:gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-0">
					{timeline.map((step, idx) => (
						<React.Fragment key={idx}>
							{/* Step Card */}
							<div className="relative z-10 flex w-full items-start gap-4 text-left lg:w-[220px] lg:flex-col lg:items-center lg:text-center">
								{/* Icon */}
								<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-gold/30 bg-white text-brand-gold sm:h-14 sm:w-14 lg:mb-6 lg:h-[88px] lg:w-[88px]">
									<step.icon className="h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8" strokeWidth={1.5} />
								</div>

								{/* Content */}
								<div className="flex-1 lg:px-4">
									<h4 className="mb-1 flex flex-row items-center gap-2 font-bold text-sm text-brand-navy sm:text-base lg:mb-3 lg:flex-col lg:text-lg">
										<span className="text-brand-gold lg:mb-2 lg:text-lg">
											0{idx + 1}<span className="lg:hidden">.</span>
										</span>
										{step.title}
									</h4>
									<p className="text-gray-500 text-xs leading-relaxed sm:text-sm">
										{step.description}
									</p>
								</div>
							</div>

							{/* Connector Line (Desktop Only) */}
							{idx < timeline.length - 1 && (
								<div className="relative z-0 -mx-8 hidden h-[88px] flex-1 items-center justify-center text-brand-gold/40 lg:flex">
									<div className="mx-1 w-full border-current border-t-[2px] border-dashed" />
									<ChevronRight className="-ml-2 shrink-0" size={20} />
								</div>
							)}
						</React.Fragment>
					))}
				</div>

				{/* Bottom Bar */}
				<div className="mt-16 rounded-3xl border border-brand-gold/10 bg-white p-6 shadow-sm sm:mt-24 sm:p-8 lg:p-12">
					<div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-brand-gold/20">
						{features.map((feature, idx) => (
							<div
								className="flex flex-col items-center text-center lg:px-6 last:col-span-2 last:mx-auto last:max-w-[200px] sm:last:col-span-1 sm:last:max-w-none sm:last:mx-0"
								key={idx}
							>
								<feature.icon
									className="mb-4 h-8 w-8 text-brand-gold"
									strokeWidth={1.5}
								/>
								<h5 className="mb-3 font-bold text-brand-navy text-sm sm:text-base">
									{feature.title}
								</h5>
								<p className="text-gray-500 text-xs leading-relaxed sm:text-sm">
									{feature.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

export default OurJourney;
