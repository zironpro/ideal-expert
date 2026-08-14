"use client";

import Image from "next/image";

import {
	CheckCircle2,
	ChevronRight,
	FileText,
	MapPin,
	Package,
	Truck,
} from "lucide-react";

const steps = [
	{
		id: "01",
		title: "Request a Quote",
		description: "Share your shipment details with us.",
		icon: FileText,
	},
	{
		id: "02",
		title: "We Plan & Optimize",
		description: "We find the best route and solution.",
		icon: Package,
	},
	{
		id: "03",
		title: "We Move Your Cargo",
		description: "Your cargo is picked up and in transit.",
		icon: Truck,
	},
	{
		id: "04",
		title: "Real-Time Tracking",
		description: "Track your shipment at every step.",
		icon: MapPin,
	},
	{
		id: "05",
		title: "Delivered Safely",
		description: "On-time delivery to your destination.",
		icon: CheckCircle2,
	},
];

export function HowWeWorkSection() {
	return (
		<section className="relative w-full overflow-hidden bg-background py-8 sm:py-12">
			<div className="container relative z-10">
				{/* Top Header */}
				<div className="mb-12 lg:mb-20">
					<h3 className="mb-3 font-bold text-brand-gold text-sm uppercase tracking-widest sm:text-base">
						How It Works
					</h3>
					<h2 className="font-bold text-3xl text-foreground leading-tight sm:text-4xl md:text-5xl">
						Simple Steps, Seamless Delivery
					</h2>
				</div>

				{/* Steps Timeline Container */}
				<div className="relative flex w-full flex-col gap-10 md:flex-row md:justify-between md:gap-4 lg:w-[75%] xl:w-[70%]">
					{steps.map((step, index) => {
						const Icon = step.icon;
						const isLast = index === steps.length - 1;

						return (
							<div
								className="relative flex flex-1 flex-col items-start text-left"
								key={step.id}
							>
								{/* Icon Area & Connecting Line */}
								<div className="relative mb-6 w-full">
									{/* Dotted Connector for Desktop */}
									{!isLast && (
										<div className="absolute top-1/2 right-2 left-[calc(4rem+0.75rem)] hidden -translate-y-1/2 items-center md:flex">
											<div className="flex-1 border-border border-t-[1.5px] border-dashed" />
											<ChevronRight
												className="-ml-1.5 h-4 w-4 shrink-0 text-border"
												strokeWidth={3}
											/>
										</div>
									)}

									{/* Step Icon */}
									<div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-border/50 bg-background shadow-sm transition-all hover:border-brand-gold/30 hover:shadow-md">
										<Icon
											className="h-6 w-6 text-brand-gold"
											strokeWidth={1.5}
										/>
									</div>
								</div>

								{/* Step Details */}
								<span className="mb-2 font-bold text-brand-gold text-sm sm:text-base">
									{step.id}
								</span>
								<h4 className="mb-2 font-bold text-base text-foreground sm:text-lg md:pr-4">
									{step.title}
								</h4>
								<p className="text-secondary-foreground text-sm leading-relaxed sm:text-base md:pr-4">
									{step.description}
								</p>
							</div>
						);
					})}
				</div>
			</div>

			{/* Right Illustration / Background Image */}
			<div className="pointer-events-none absolute top-0 right-0 bottom-0 z-0 hidden w-[40%] items-center justify-end lg:flex">
				<div className="relative h-[90%] max-h-[500px] w-full">
					<Image
						alt="Logistics Process Illustration"
						className="object-contain object-right"
						fill
						priority
						src="/images/we-work.png"
					/>
				</div>
			</div>
		</section>
	);
}

export default HowWeWorkSection;
