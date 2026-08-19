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
				<div className="mb-10 text-center md:text-left lg:mb-14">
					<h3 className="mb-3 font-bold text-brand-gold text-sm uppercase tracking-widest sm:text-base">
						Why Choose Us
					</h3>
					<h2 className="font-bold text-3xl text-foreground leading-tight sm:text-4xl md:text-5xl">
						Technology. Transparency. Trust.
					</h2>
				</div>

				{/* Features Row */}
				<div className="relative w-full py-8 lg:w-[65%] xl:w-[75%]">
					<div className="grid grid-cols-2 gap-x-4 gap-y-8 divide-border sm:grid-cols-2 xl:grid-cols-4 xl:gap-0 xl:divide-x">
						{reasons.map((reason, index) => {
							const Icon = reason.icon;
							return (
								<div
									className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-start sm:gap-4 sm:text-left xl:px-4 last:xl:pr-0 first:xl:pl-0"
									key={index}
								>
									<Icon
										className="h-8 w-8 shrink-0 text-brand-gold sm:h-7 sm:w-7"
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
			<div className="pointer-events-none relative mt-8 flex w-full items-center justify-center lg:absolute lg:bottom-0 lg:right-0 lg:top-0 lg:mt-0 lg:w-[40%] lg:justify-end z-0">
				<div className="relative h-[250px] w-full max-w-md sm:h-[350px] lg:h-[90%] lg:max-h-[500px] lg:max-w-none">
					<Image
						alt="Technology and Trust Illustration"
						className="object-contain object-center lg:object-right"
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
