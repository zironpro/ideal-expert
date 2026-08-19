"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { ArrowRight, Menu, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Navbar() {
	const [isOpen, setIsOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const [dragY, setDragY] = useState(0);
	const [isDragging, setIsDragging] = useState(false);
	const [startY, setStartY] = useState(0);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 20);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "";
		}
		return () => {
			document.body.style.overflow = "";
		};
	}, [isOpen]);

	const navLinks = [
		{ name: "Home", href: "/" },
		{ name: "Services", href: "/service-page" },

		{ name: "About Us", href: "/about-us" },
		{ name: "Contact", href: "/contact" },
	];

	const handleDragStart = (e: React.TouchEvent | React.MouseEvent) => {
		setIsDragging(true);
		const y = "touches" in e ? e.touches[0].clientY : e.clientY;
		setStartY(y);
	};

	const handleDragMove = (e: React.TouchEvent | React.MouseEvent) => {
		if (!isDragging) return;
		const y = "touches" in e ? e.touches[0].clientY : e.clientY;
		const deltaY = y - startY;
		if (deltaY > 0) {
			setDragY(deltaY);
		}
	};

	const handleDragEnd = () => {
		setIsDragging(false);
		if (dragY > 100) {
			setIsOpen(false);
		}
		setDragY(0);
	};

	useEffect(() => {
		if (!isOpen) setDragY(0);
	}, [isOpen]);

	return (
		<>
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
						href="/quote"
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

			</header>

			{/* Mobile Navigation Bottom Sheet */}
			{/* Backdrop Overlay */}
			{isOpen && (
				<div
					className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity lg:hidden"
					onClick={() => setIsOpen(false)}
				/>
			)}

			{/* Sheet */}
			<div
				className="fixed inset-x-0 bottom-0 z-[70] transform rounded-t-[2rem] bg-background p-6 shadow-2xl lg:hidden"
				style={{
					transform: isOpen ? `translateY(${dragY}px)` : "translateY(100%)",
					transition: isDragging ? "none" : "transform 0.3s ease-in-out",
				}}
			>
				{/* Draggable Header */}
				<div
					className="cursor-grab active:cursor-grabbing"
					onMouseDown={handleDragStart}
					onMouseLeave={handleDragEnd}
					onMouseMove={handleDragMove}
					onMouseUp={handleDragEnd}
					onTouchEnd={handleDragEnd}
					onTouchMove={handleDragMove}
					onTouchStart={handleDragStart}
				>
					{/* Handle */}
					<button
						aria-label="Close menu"
						className="mx-auto mb-6 flex w-full cursor-pointer items-center justify-center p-2 pt-0 outline-none"
						onClick={() => {
							if (dragY < 10) setIsOpen(false);
						}}
					>
						<div className="h-1.5 w-12 rounded-full bg-border transition-colors hover:bg-foreground/30" />
					</button>

					{/* Logo */}
					<div className="mb-6 flex justify-center border-border/50 border-b pb-6">
						<Image
							alt="Logo"
							className="pointer-events-none h-10 w-auto object-contain"
							height={40}
							src="/logo/logo.svg"
							width={140}
						/>
					</div>
				</div>

				<div className="flex max-h-[60vh] flex-col space-y-4 overflow-y-auto">
					{navLinks.map((link) => (
						<Link
							className="font-medium text-foreground text-lg transition-colors hover:text-brand-gold"
							href={link.href}
							key={link.name}
							onClick={() => setIsOpen(false)}
						>
							{link.name}
						</Link>
					))}
					<div className="border-border/50 border-t pt-6 pb-2">
						<Link
							className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gold px-6 py-4 font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-brand-gold-dark"
							href="/quote"
							onClick={() => setIsOpen(false)}
						>
							Get Instant Quote
							<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
						</Link>
					</div>
				</div>
			</div>
		</>
	);
}

export default Navbar;
