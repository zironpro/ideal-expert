"use client";

import Image from "next/image";
import Link from "next/link";

import { Clock, Globe, Headset, Mail, Phone, ShieldCheck } from "lucide-react";

export function ContactHero() {
	return (
		<section className="relative flex min-h-[80vh] w-full items-center overflow-hidden bg-white pt-20 lg:min-h-screen">
			{/* Background Image Layer */}
			<div className="absolute inset-0 z-0 hidden md:block">
				<Image
					alt="Contact Us"
					className="-z-10 object-cover object-center opacity-100"
					fill
					priority
					src="/images/contact-banner.png"
				/>
				{/* Gradient overlay to ensure text readability */}
				<div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent md:w-2/3" />
			</div>

			<div className="container relative z-10 py-12">
				{/* Hero Content */}
				<div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left lg:max-w-3xl">
					<h3 className="mb-4 font-semibold text-brand-gold text-sm uppercase tracking-widest">
						CONTACT US
					</h3>
					<h1 className="mb-6 font-medium text-4xl text-brand-navy leading-tight sm:text-5xl lg:text-6xl">
						Let&apos;s Connect. <br />
						<span className="whitespace-nowrap">
							We&apos;re Here to <span className="text-brand-gold">Help.</span>
						</span>
					</h1>

					<p className="mx-auto mb-10 max-w-lg text-gray-600 text-lg leading-relaxed sm:text-xl md:mx-0">
						Have a question or need a logistics solution? Our team is ready to
						assist you with reliable and efficient support.
					</p>

					{/* Action Buttons */}
					<div className="mb-16 flex w-full flex-row items-center justify-center gap-3 sm:justify-center md:justify-start">
						<Link
							className="group flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-gold px-2 py-3.5 font-medium text-primary-foreground text-sm shadow-sm transition-colors hover:bg-brand-gold-dark sm:w-auto sm:flex-none sm:px-8 sm:text-base"
							href="mailto:info@idealexpertcargo.com"
						>
							<Mail className="h-4 w-4 sm:h-5 sm:w-5" />
							Email Us
						</Link>
						<Link
							className="group flex flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-background px-2 py-3.5 font-medium text-foreground text-sm shadow-sm transition-colors hover:bg-secondary sm:w-auto sm:flex-none sm:px-8 sm:text-base"
							href="tel:+97141234567"
						>
							<Phone className="h-4 w-4 text-brand-gold transition-transform group-hover:scale-110 sm:h-5 sm:w-5" />
							Call Us Now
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
									Countries Covered
								</p>
							</div>
						</div>

						{/* Stat 2 */}
						<div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:items-start sm:gap-3 sm:text-left">
							<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/10">
								<Clock className="h-5 w-5 text-brand-gold" />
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
								alt="Contact Us"
								className="h-auto w-full object-cover"
								height={600}
								priority
								src="/images/contact-mobile-banner.png"
								width={800}
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default ContactHero;
