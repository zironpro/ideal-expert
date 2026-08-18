"use client";

import Image from "next/image";
import Link from "next/link";

import {
	ArrowRight,
	Globe,
	Headset,
	PackageCheck,
	ShieldCheck,
} from "lucide-react";

export function HeroSection() {
	return (
		<section className="relative flex min-h-screen w-full items-center pt-20">
			{/* Background Image Layer */}
			<div className="absolute inset-0 z-0">
				<Image
					alt="Hero Background"
					className="-z-10 object-cover object-center"
					fill
					priority
					src="/images/hero-img.png"
				/>
			</div>

			{/* Main Content */}
			<div className="container relative z-10 py-12">
				<div className="max-w-2xl lg:max-w-3xl">
					{/* Eyebrow */}
					<h3 className="mb-4 font-semibold text-brand-gold text-sm uppercase tracking-widest">
						Global Logistics Partner
					</h3>

					{/* Headline */}
					<h1 className="mb-6 font-medium text-5xl text-foreground leading-tight sm:text-6xl lg:text-7xl">
						Moving Businesses <br />
						<span className="text-brand-gold">Beyond</span> Boundaries
					</h1>

					{/* Subtitle */}
					<p className="mb-10 max-w-lg text-lg text-secondary-foreground leading-relaxed sm:text-xl">
						Smart logistics solutions that connect markets, deliver value, and
						drive your business forward.
					</p>

					{/* Action Buttons */}
					<div className="mb-16 flex flex-wrap items-center gap-4">
						<Link
							className="group flex items-center gap-2 rounded-lg bg-brand-gold px-8 py-3.5 font-medium text-primary-foreground shadow-sm transition-colors hover:bg-brand-gold-dark"
							href="#services"
						>
							Explore Services
							<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
						</Link>

						<Link
							className="group flex items-center gap-2 rounded-lg border border-border bg-background px-8 py-3.5 font-medium text-foreground shadow-sm transition-colors hover:bg-secondary"
							href="#contact"
						>
							Contact Us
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
									Served
								</p>
							</div>
						</div>

						{/* Stat 2 */}
						<div className="flex items-start gap-3">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/10">
								<PackageCheck className="h-5 w-5 text-brand-gold" />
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

export default HeroSection;
