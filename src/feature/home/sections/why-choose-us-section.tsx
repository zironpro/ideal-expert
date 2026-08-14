"use client";

import Image from "next/image";

import { Leaf, Plane, ShieldCheck, Users } from "lucide-react";

const reasons = [
	{
		title: "Smart Technology",
		description: "AI-powered routing & optimization",
		icon: Plane,
	},
	{
		title: "Secure & Reliable",
		description: "Your cargo is safe with us",
		icon: ShieldCheck,
	},
	{
		title: "Sustainable Logistics",
		description: "Committed to a greener future",
		icon: Leaf,
	},
	{
		title: "Customer First",
		description: "Your success is our priority",
		icon: Users,
	},
];

export function WhyChooseUsSection() {
	return (
		<section className="relative w-full overflow-hidden bg-background py-8 sm:py-12">
			<div className="container relative z-10">
				{/* Top Header */}
				<div className="mb-10 lg:mb-14">
					<h3 className="mb-3 font-bold text-brand-gold text-sm uppercase tracking-widest sm:text-base">
						Why Choose Us
					</h3>
					<h2 className="font-bold text-3xl text-foreground leading-tight sm:text-4xl md:text-5xl">
						Technology. Transparency. Trust.
					</h2>
				</div>

				{/* Features Row */}
				<div className="relative w-full border-border/50 border-y py-8 lg:w-[65%] xl:w-[75%]">
					<div className="grid grid-cols-1 gap-8 divide-border sm:grid-cols-2 xl:grid-cols-5 xl:gap-0 xl:divide-x">
						{reasons.map((reason, index) => {
							const Icon = reason.icon;
							return (
								<div
									className="flex items-start gap-3 xl:px-4 last:xl:pr-0 first:xl:pl-0"
									key={index}
								>
									<Icon
										className="h-7 w-7 shrink-0 text-brand-gold"
										strokeWidth={1.5}
									/>
									<div className="flex flex-col">
										<h4 className="mb-2 font-bold text-base text-foreground sm:text-lg">
											{reason.title}
										</h4>
										<p className="text-secondary-foreground text-sm leading-relaxed sm:text-base">
											{reason.description}
										</p>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>

			{/* Right Illustration / Background Image */}
			<div className="pointer-events-none absolute top-0 right-0 bottom-0 z-0 hidden w-[40%] items-center justify-end lg:flex">
				<div className="relative h-[90%] max-h-[500px] w-full">
					<Image
						alt="Technology and Trust Illustration"
						className="object-contain object-right"
						fill
						priority
						src="/images/why-choose-us.png"
					/>
				</div>
			</div>
		</section>
	);
}

export default WhyChooseUsSection;
