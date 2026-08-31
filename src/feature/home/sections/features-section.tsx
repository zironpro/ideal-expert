"use client";

import Image from "next/image";
import Link from "next/link";

import {
	ArrowRight,
	CircleDollarSign,
	Headset,
	ShieldCheck,
	Truck,
} from "lucide-react";

const features = [
	{
		title: "Smart Solutions",
		description:
			"Technology-driven logistics designed for efficiency, visibility and control.",
		icon: Truck,
	},
	{
		title: "Reliable Service",
		description: "Consistent and dependable delivery you can trust.",
		icon: ShieldCheck,
	},
	{
		title: "Cost Efficiency",
		description: "Optimized routes and processes that reduce costs and improve efficiency.",
		icon: CircleDollarSign,
	},
	{
		title: "Customer First",
		description:
			"Dedicated support and customized solutions built around your needs.",
		icon: Headset,
	},
];

export function FeaturesSection() {
	return (
		<section className="container relative z-20 py-8 sm:py-12">
			<div className="flex flex-col items-stretch gap-6 xl:flex-row">
				{/* Main Features Card */}
				<div className="flex-1 rounded-2xl border border-border/50 bg-background p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:p-10">
					<div className="grid h-full grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-border">
						{features.map((feature, index) => {
							const Icon = feature.icon;
							return (
								<div
									className="flex h-full flex-col items-center px-2 text-center sm:px-6"
									key={index}
								>
									<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-secondary sm:mb-5 sm:h-14 sm:w-14">
										<Icon
											className="h-5 w-5 text-brand-gold sm:h-6 sm:w-6"
											strokeWidth={1.5}
										/>
									</div>
									<h3 className="mb-2 font-bold text-base text-foreground sm:mb-3 sm:text-lg">
										{feature.title}
									</h3>
									<p className="mb-6 flex-grow text-muted-foreground text-xs leading-relaxed sm:text-base">
										{feature.description}
									</p>
									<div className="mt-auto h-0.5 w-6 rounded-full bg-brand-gold-light" />
								</div>
							);
						})}
					</div>
				</div>

				{/* Custom Solution CTA Card */}
				<div className="flex shrink-0 items-stretch xl:w-[450px]">
					<div className="relative flex w-full flex-col justify-center overflow-hidden rounded-2xl bg-[#D4A346] px-6 py-8 text-left shadow-md sm:px-8 md:py-12">
						{/* Content */}
						<div className="relative z-10 max-w-[65%] sm:max-w-[60%]">
							<h3 className="mb-2 whitespace-nowrap font-bold text-white text-xl tracking-tight md:text-2xl">
								Need a Custom Solution?
							</h3>
							<p className="mb-6 text-sm text-white/95 leading-relaxed sm:text-base">
								We design logistics solutions tailored to your unique business
								needs.
							</p>
							<Link
								className="group inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 font-semibold text-[#D4A346] text-xs shadow-sm transition-colors hover:bg-white/90 sm:text-sm"
								href="/contact"
							>
								Talk to an Expert
								<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
							</Link>
						</div>

						{/* Box Image */}
						<div className="pointer-events-none absolute top-1/2 right-[-25%] z-0 h-[170%] w-[85%] -translate-y-1/2 sm:right-[-20%] sm:w-[80%]">
							<Image
								alt="Custom Solutions Box"
								className="object-contain object-right"
								fill
								priority
								src="/images/feature-img.png"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default FeaturesSection;
