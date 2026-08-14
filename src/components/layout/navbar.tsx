"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { ArrowRight, Menu, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Navbar() {
	const [isOpen, setIsOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 20);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const navLinks = [
		{ name: "Home", href: "/" },
		{ name: "Services", href: "#services" },
		{ name: "Global Network", href: "#network" },
		{ name: "Track & Trace", href: "#track" },
		{ name: "About Us", href: "#about" },
		{ name: "Contact", href: "#contact" },
	];

	return (
		<header
			className={`fixed top-0 right-0 left-0 z-50 w-full text-foreground transition-all duration-300 ${
				isScrolled ? "bg-white/95 shadow-sm backdrop-blur-sm" : "bg-transparent"
			}`}
		>
			{/* Main Navigation Bar */}
			<div
				className={`container flex items-center justify-between transition-all duration-500 ${
					isScrolled ? "h-16 sm:h-20" : "h-20 sm:h-24"
				}`}
			>
				{/* Logo */}
				<Link className="flex items-center" href="/">
					<Image
						alt="Expert Cargo LLC Logo"
						className="h-14 w-auto object-contain transition-transform hover:scale-105 sm:h-20"
						height={80}
						priority
						src="/logo/logo.svg"
						width={220}
					/>
				</Link>

				{/* Desktop Navigation Links */}
				<nav className="hidden items-center gap-8 lg:flex">
					{navLinks.map((link) => (
						<Link
							className="font-semibold text-base text-foreground transition-colors hover:text-brand-gold"
							href={link.href}
							key={link.name}
						>
							{link.name}
						</Link>
					))}
				</nav>

				{/* Desktop Right Action Buttons */}
				<div className="hidden items-center gap-3 md:flex">
					<Button
						aria-label="Search"
						className="text-muted-foreground hover:bg-secondary hover:text-foreground"
						size="icon"
						variant="ghost"
					>
						<Search className="h-4 w-4" />
					</Button>

					<Link
						className="group flex items-center gap-2 rounded-lg bg-brand-gold px-6 py-2.5 font-medium text-primary-foreground shadow-sm transition-colors hover:bg-brand-gold-dark"
						href="#quote"
					>
						Get Instant Quote
						<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
					</Link>
				</div>

				{/* Mobile Hamburger Menu Toggle */}
				<div className="flex items-center gap-2 lg:hidden">
					<Button
						aria-label="Toggle navigation menu"
						className="text-muted-foreground hover:bg-secondary hover:text-foreground"
						onClick={() => setIsOpen(!isOpen)}
						size="icon"
						variant="ghost"
					>
						{isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
					</Button>
				</div>
			</div>

			{/* Mobile Navigation Dropdown */}
			{isOpen && (
				<div className="border-border border-t bg-background p-6 shadow-2xl backdrop-blur-xl lg:hidden">
					<div className="flex flex-col space-y-4">
						{navLinks.map((link) => (
							<Link
								className="font-semibold text-base text-foreground transition-colors hover:text-brand-gold"
								href={link.href}
								key={link.name}
								onClick={() => setIsOpen(false)}
							>
								{link.name}
							</Link>
						))}
						<div className="border-border border-t pt-4">
							<Link
								className="group flex w-full items-center justify-center gap-2 rounded-lg bg-brand-gold px-6 py-3 font-medium text-primary-foreground shadow-sm transition-colors hover:bg-brand-gold-dark"
								href="#quote"
								onClick={() => setIsOpen(false)}
							>
								Get Instant Quote
								<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
							</Link>
						</div>
					</div>
				</div>
			)}
		</header>
	);
}

export default Navbar;
