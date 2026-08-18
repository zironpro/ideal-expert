"use client";

import Image from "next/image";
import Link from "next/link";

import { ArrowRight, Clock, Globe, Headset, ShieldCheck } from "lucide-react";

export function CompanyHero() {
	return (
		<section className="relative flex min-h-[80vh] w-full items-center pt-20 lg:min-h-screen">
			{/* Background Image Layer */}
			<div className="absolute inset-0 z-0">
				<Image
					alt="About Ideal Expert Cargo LLC"
					className="-z-10 object-cover object-center opacity-30 md:opacity-100"
					fill
					priority
					src="/images/company-hero.png"
				/>
				{/* Gradient overlay to ensure text readability on mobile and small screens */}
				<div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent md:w-2/3" />
			</div>

			{/* Main Content */}
			<div className="container relative z-10 py-12">
				<div className="max-w-2xl lg:max-w-3xl">
					{/* Eyebrow */}
					<h3 className="mb-4 font-semibold text-brand-gold text-sm uppercase tracking-widest">
						ABOUT IDEAL EXPERT CARGO LLC
					</h3>

					<h1 className="mb-6 font-medium text-4xl text-brand-navy leading-tight sm:text-5xl lg:text-6xl">
						Delivering Trust. <br />
						Driving <span className="text-brand-gold">Connections.</span>
					</h1>

					{/* Subtitle */}
					<p className="mb-10 max-w-lg text-gray-600 text-lg leading-relaxed sm:text-xl">
						Ideal Expert Cargo LLC is a global logistics partner committed to
						delivering smart, reliable, and efficient solutions that connect
						businesses worldwide.
					</p>

					{/* Action Buttons */}
					<div className="mb-16 flex flex-wrap items-center gap-4">
						<Link
							className="group flex items-center gap-2 rounded-lg bg-brand-gold px-8 py-3.5 font-medium text-primary-foreground shadow-sm transition-colors hover:bg-brand-gold-dark"
							href="/quote"
						>
							Get a Quote
							<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
						</Link>

						<Link
							className="group flex items-center gap-2 rounded-lg border border-border bg-background px-8 py-3.5 font-medium text-foreground shadow-sm transition-colors hover:border-brand-gold hover:text-brand-gold"
							href="/contact"
						>
							Talk to an Expert
							<Headset className="h-5 w-5 text-brand-gold transition-transform group-hover:scale-110" />
						</Link>
					</div>

					{/* Stats / Features */}
					<div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-6">
						{/* Stat 1 */}
						<div className="flex items-start gap-3">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/10">
								<Globe className="h-5 w-5 text-brand-gold" />
							</div>
							<div>
								<h4 className="font-bold text-foreground text-sm sm:text-base">
									120+
								</h4>
								<p className="font-medium text-secondary-foreground text-xs sm:text-sm">
									Countries
									<br />
									Covered
								</p>
							</div>
						</div>

						{/* Stat 2 */}
						<div className="flex items-start gap-3">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/10">
								<Clock className="h-5 w-5 text-brand-gold" />
							</div>
							<div>
								<h4 className="font-bold text-foreground text-sm sm:text-base">
									On-Time
								</h4>
								<p className="font-medium text-secondary-foreground text-xs sm:text-sm">
									Delivery
									<br />
									99.9%
								</p>
							</div>
						</div>

						{/* Stat 3 */}
						<div className="flex items-start gap-3">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/10">
								<Headset className="h-5 w-5 text-brand-gold" />
							</div>
							<div>
								<h4 className="font-bold text-foreground text-sm sm:text-base">
									24/7
								</h4>
								<p className="font-medium text-secondary-foreground text-xs sm:text-sm">
									Support
									<br />
									Always Here
								</p>
							</div>
						</div>

						{/* Stat 4 */}
						<div className="flex items-start gap-3">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/10">
								<ShieldCheck className="h-5 w-5 text-brand-gold" />
							</div>
							<div>
								<h4 className="font-bold text-foreground text-sm sm:text-base">
									Secure &
								</h4>
								<p className="font-medium text-secondary-foreground text-xs sm:text-sm">
									Reliable
									<br />
									Every Time
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default CompanyHero;
