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
		<section className="relative flex min-h-screen w-full items-center overflow-hidden pt-20">
			{/* Background Image Layer */}
			<div className="absolute inset-0 z-0 hidden md:block">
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
				<div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left lg:max-w-3xl">
					{/* Eyebrow */}
					<h3 className="mb-4 font-semibold text-brand-gold text-sm uppercase tracking-widest">
						Global Logistics Partner
					</h3>

					{/* Headline */}
					<h1 className="mb-6 font-medium text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
						Moving Businesses <br className="hidden sm:block" />
						<span className="text-brand-gold">Beyond</span> Boundaries
					</h1>

					{/* Subtitle */}
					<p className="mx-auto mb-10 max-w-lg text-lg text-secondary-foreground leading-relaxed sm:text-xl md:mx-0">
						Smart logistics solutions that connect markets, deliver value, and
						drive your business forward.
					</p>

					{/* Action Buttons */}
					<div className="mb-16 flex w-full flex-row items-center justify-center gap-3 sm:justify-center md:justify-start">
						<Link
							className="group flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-gold px-2 py-3.5 font-medium text-primary-foreground text-sm shadow-sm transition-colors hover:bg-brand-gold-dark sm:w-auto sm:flex-none sm:px-8 sm:text-base"
							href="/service-page"
						>
							Explore Services
							<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5" />
						</Link>

						<Link
							className="group flex flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-background px-2 py-3.5 font-medium text-foreground text-sm shadow-sm transition-colors hover:bg-secondary sm:w-auto sm:flex-none sm:px-8 sm:text-base"
							href="/contact"
						>
							Contact Us
							<Headset className="h-4 w-4 text-brand-gold transition-transform group-hover:scale-110 sm:h-5 sm:w-5" />
						</Link>
					</div>


					{/* Stats / Features */}
					<div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-6">
						{/* Stat 1 */}
						<div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:items-start sm:gap-3 sm:text-left">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/10">
								<Globe className="h-5 w-5 text-brand-gold" />
							</div>
							<div>
								<h4 className="font-bold text-foreground text-sm sm:text-base">
									120+
								</h4>
								<p className="font-medium text-secondary-foreground text-xs sm:text-sm">
									Countries Served
								</p>
							</div>
						</div>

						{/* Stat 2 */}
						<div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:items-start sm:gap-3 sm:text-left">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/10">
								<PackageCheck className="h-5 w-5 text-brand-gold" />
							</div>
							<div>
								<h4 className="font-bold text-foreground text-sm sm:text-base">
									99.9%
								</h4>
								<p className="font-medium text-secondary-foreground text-xs sm:text-sm">
									On-Time Delivery
								</p>
							</div>
						</div>

						{/* Stat 3 */}
						<div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:items-start sm:gap-3 sm:text-left">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/10">
								<Headset className="h-5 w-5 text-brand-gold" />
							</div>
							<div>
								<h4 className="font-bold text-foreground text-sm sm:text-base">
									24/7
								</h4>
								<p className="font-medium text-secondary-foreground text-xs sm:text-sm">
									Support Always Here
								</p>
							</div>
						</div>

						{/* Stat 4 */}
						<div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:items-start sm:gap-3 sm:text-left">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/10">
								<ShieldCheck className="h-5 w-5 text-brand-gold" />
							</div>
							<div>
								<h4 className="font-bold text-foreground text-sm sm:text-base">
									Secure
								</h4>
								<p className="font-medium text-secondary-foreground text-xs sm:text-sm">
									& Reliable Every Time
								</p>
							</div>
						</div>
					</div>

					{/* Mobile Image */}
					<div className="relative mt-12 block w-[100vw] left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] md:hidden">
						<div className="relative w-full overflow-hidden">
							<Image
								alt="Hero"
								className="h-auto w-full object-cover"
								height={600}
								priority
								src="/images/hero-bg-mobile.png"
								width={800}
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default HeroSection;
