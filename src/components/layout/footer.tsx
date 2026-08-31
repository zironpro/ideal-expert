"use client";

import Image from "next/image";
import Link from "next/link";

import { ChevronRight, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
	services: [
		{ name: "Air Freight", href: "/service-page/air-freight" },
		{ name: "Land Freight", href: "/service-page/land-freight" },
		{ name: "Sea Freight", href: "/service-page/sea-freight" },
		{ name: "Customs Clearance", href: "/service-page/customs-clearance" },
		{
			name: "Documentation Support",
			href: "/service-page/documentation-support",
		},
	],
	solutions: [
		{ name: "Door-to-Door Delivery", href: "/service-page" },
		{ name: "End-to-End Logistics", href: "/service-page" },
		{ name: "Integrated Solutions", href: "/service-page" },
		{ name: "Consulting Services", href: "/contact" },
	],
	company: [
		{ name: "About Us", href: "/about-us" },
		{ name: "Our Network", href: "/about-us" },
		{ name: "Careers", href: "/contact" },
		{ name: "Contact Us", href: "/contact" },
		{ name: "Get a Quote", href: "/quote" },
	],
	social: [
		{ name: "LinkedIn", href: "#" },
		{ name: "Instagram", href: "#" },
		{ name: "Facebook", href: "#" },
	],
};

export function Footer() {
	return (
		<footer className="relative bg-[#FCFBF7] pt-16">
			<div className="container relative z-10 pt-8 pb-16">
				{/* Main Columns */}
				<div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
					{/* Column 1: Brand & Contact */}
					<div className="lg:col-span-3">
						<div className="mb-6">
							<Link className="inline-block" href="/">
								<Image
									alt="Ideal Expert Cargo LLC"
									className="h-auto w-[180px] object-contain"
									height={60}
									src="/logo/logo.svg"
									width={180}
								/>
							</Link>
						</div>
						<p className="mb-8 text-secondary-foreground text-sm leading-relaxed sm:text-base">
							Ideal Expert Cargo LLC provides end-to-end logistics solutions
							that connect businesses worldwide. Reliable. Efficient. Global.
						</p>
						<ul className="flex flex-col gap-4 text-secondary-foreground text-sm sm:text-base">
							<li className="flex items-start gap-3">
								<MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
								<span>
									Dubai, UAE
								</span>
							</li>
							<li className="flex items-center gap-3">
								<Phone className="h-5 w-5 shrink-0 text-brand-gold" />
								<Link
									className="transition-colors hover:text-brand-gold"
									href="tel:+971507548488"
								>
									+971 50 754 8488
								</Link>
							</li>
							<li className="flex items-center gap-3">
								<Mail className="h-5 w-5 shrink-0 text-brand-gold" />
								<Link
									className="transition-colors hover:text-brand-gold"
									href="mailto:info@idealexpert.ae"
								>
									info@idealexpert.ae
								</Link>
							</li>
						</ul>
					</div>

					{/* Column 2: Links (Services, Solutions, Company) */}
					<div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-9 lg:border-brand-gold/20 lg:border-l lg:pl-8">
						{/* Services */}
						<div>
							<h3 className="mb-6 font-bold text-foreground uppercase tracking-wider">
								Services
							</h3>
							<ul className="flex flex-col gap-3">
								{footerLinks.services.map((link, i) => (
									<li key={i}>
										<Link
											className="group flex items-center text-secondary-foreground text-sm transition-colors hover:text-brand-gold sm:text-base"
											href={link.href}
										>
											<ChevronRight className="mr-1 h-3 w-3 text-brand-gold transition-transform group-hover:translate-x-1" />
											{link.name}
										</Link>
									</li>
								))}
							</ul>
						</div>

						{/* Solutions */}
						<div>
							<h3 className="mb-6 font-bold text-foreground uppercase tracking-wider">
								Solutions
							</h3>
							<ul className="flex flex-col gap-3">
								{footerLinks.solutions.map((link, i) => (
									<li key={i}>
										<Link
											className="group flex items-center text-secondary-foreground text-sm transition-colors hover:text-brand-gold sm:text-base"
											href={link.href}
										>
											<ChevronRight className="mr-1 h-3 w-3 text-brand-gold transition-transform group-hover:translate-x-1" />
											{link.name}
										</Link>
									</li>
								))}
							</ul>
						</div>

						{/* Company */}
						<div>
							<h3 className="mb-6 font-bold text-foreground uppercase tracking-wider">
								Company
							</h3>
							<ul className="flex flex-col gap-3">
								{footerLinks.company.map((link, i) => (
									<li key={i}>
										<Link
											className="group flex items-center text-secondary-foreground text-sm transition-colors hover:text-brand-gold sm:text-base"
											href={link.href}
										>
											<ChevronRight className="mr-1 h-3 w-3 text-brand-gold transition-transform group-hover:translate-x-1" />
											{link.name}
										</Link>
									</li>
								))}
							</ul>
						</div>

						{/* Social - Temporarily Commented Out
						<div>
							<h3 className="mb-6 font-bold text-foreground uppercase tracking-wider">
								Social
							</h3>
							<ul className="flex flex-col gap-3">
								{footerLinks.social.map((link, i) => (
									<li key={i}>
										<Link
											className="group flex items-center text-secondary-foreground text-sm transition-colors hover:text-brand-gold sm:text-base"
											href={link.href}
										>
											<ChevronRight className="mr-1 h-3 w-3 text-brand-gold transition-transform group-hover:translate-x-1" />
											{link.name}
										</Link>
									</li>
								))}
							</ul>
						</div>
						*/}
					</div>
				</div>
			</div>

			{/* Bottom Dark Bar */}
			<div className="border-[#D4A346] border-t-4 bg-[#111111] py-8">
				<div className="container flex flex-col items-center justify-between gap-8 lg:flex-row">
					{/* Copyright & Links */}
					<div className="flex flex-col items-center gap-2 text-center lg:items-start lg:text-left">
						<p className="text-sm text-white/80">
							&copy; {new Date().getFullYear()} Ideal Expert Cargo LLC. All
							rights reserved.
						</p>
						<div className="flex flex-wrap items-center justify-center gap-4 text-white/60 text-xs">
							<Link className="transition-colors hover:text-white" href="/privacy">
								Privacy Policy
							</Link>
							<span>|</span>
							<Link className="transition-colors hover:text-white" href="/terms">
								Terms & Conditions
							</Link>
							{/* <span>|</span>
							<Link className="transition-colors hover:text-white" href="#">
								Sitemap
							</Link> */}
						</div>
					</div>
					<div className="flex items-center text-sm text-white/60">
						<span>
							Designed & Developed by{" "}
							<a
								className="font-semibold text-white transition-colors hover:text-brand-gold"
								href="https://zironpro.ae/"
								rel="noopener noreferrer"
								target="_blank"
							>
								Ziron Pro
							</a>
						</span>
					</div>
				</div>
			</div>
		</footer>
	);
}
