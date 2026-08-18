"use client";

import { useRef } from "react";

import Image from "next/image";
import Link from "next/link";

import {
	ArrowLeft,
	ArrowRight,
	FileText,
	Plane,
	ShieldCheck,
	Ship,
	Truck,
} from "lucide-react";

const services = [
	{
		title: "Air Freight",
		description:
			"Fast and reliable air transportation for your time-sensitive shipments.",
		icon: Plane,
		image: "/images/air-freight.png",
	},
	{
		title: "Land Freight",
		description:
			"Efficient truckload and LTL delivery solutions across regions.",
		icon: Truck,
		image: "/images/land-freight.png",
	},
	{
		title: "Sea Freight",
		description:
			"Cost-effective FCL & LCL ocean shipping with global coverage.",
		icon: Ship,
		image: "/images/sea-freight.png",
	},
	{
		title: "Customs Clearance",
		description:
			"Smooth and compliant customs processing to keep your business moving.",
		icon: ShieldCheck,
		image: "/images/custom-clearance.png",
	},
	{
		title: "Documentation Support",
		description:
			"Comprehensive assistance with all your shipping and trade paperwork.",
		icon: FileText,
		image: "/images/documentation-support.png",
	},
];

export function ServicesSection() {
	const scrollContainerRef = useRef<HTMLDivElement>(null);
	const isDown = useRef(false);
	const startX = useRef(0);
	const scrollLeft = useRef(0);
	const isDragging = useRef(false);

	const scroll = (direction: "left" | "right") => {
		if (scrollContainerRef.current) {
			const scrollAmount = window.innerWidth < 640 ? 300 : 344;
			scrollContainerRef.current.scrollBy({
				left: direction === "left" ? -scrollAmount : scrollAmount,
				behavior: "smooth",
			});
		}
	};

	const handleMouseDown = (e: React.MouseEvent) => {
		if (!scrollContainerRef.current) return;
		isDown.current = true;
		isDragging.current = false;
		scrollContainerRef.current.style.cursor = "grabbing";
		scrollContainerRef.current.classList.remove("snap-x", "snap-mandatory");
		startX.current = e.pageX - scrollContainerRef.current.offsetLeft;
		scrollLeft.current = scrollContainerRef.current.scrollLeft;
	};

	const handleMouseLeave = () => {
		isDown.current = false;
		if (scrollContainerRef.current) {
			scrollContainerRef.current.style.cursor = "grab";
			scrollContainerRef.current.classList.add("snap-x", "snap-mandatory");
		}
	};

	const handleMouseUp = () => {
		isDown.current = false;
		if (scrollContainerRef.current) {
			scrollContainerRef.current.style.cursor = "grab";
			scrollContainerRef.current.classList.add("snap-x", "snap-mandatory");
		}
	};

	const handleMouseMove = (e: React.MouseEvent) => {
		if (!isDown.current || !scrollContainerRef.current) return;
		e.preventDefault();
		const x = e.pageX - scrollContainerRef.current.offsetLeft;
		const walk = (x - startX.current) * 1.5; // 1.5 multiplier for natural feel
		if (Math.abs(walk) > 5) {
			isDragging.current = true;
		}
		scrollContainerRef.current.scrollLeft = scrollLeft.current - walk;
	};

	return (
		<section
			className="relative w-full overflow-hidden bg-background py-8 sm:py-12"
			id="services"
		>
			<div className="container">
				{/* Section Header */}
				<div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
					<div>
						<h3 className="mb-3 font-bold text-brand-gold text-sm uppercase tracking-widest sm:text-base">
							Our Capabilities
						</h3>
						<h2 className="font-bold text-3xl text-foreground leading-tight sm:text-4xl md:text-5xl">
							End-to-End Logistics Solutions
						</h2>
					</div>

					{/* Navigation Buttons (Desktop) */}
					<div className="flex hidden items-center gap-3 md:flex">
						<button
							className="flex h-12 w-12 items-center justify-center rounded-full border border-border/80 bg-background text-secondary-foreground shadow-sm transition-colors hover:bg-secondary hover:text-foreground"
							onClick={() => scroll("left")}
						>
							<ArrowLeft className="h-5 w-5" />
						</button>
						<button
							className="flex h-12 w-12 items-center justify-center rounded-full border border-border/80 bg-background text-secondary-foreground shadow-sm transition-colors hover:bg-secondary hover:text-foreground"
							onClick={() => scroll("right")}
						>
							<ArrowRight className="h-5 w-5" />
						</button>
					</div>
				</div>

				{/* Horizontal Carousel */}
				<div
					className="flex w-full cursor-grab snap-x snap-mandatory overflow-x-auto pb-8 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
					onMouseDown={handleMouseDown}
					onMouseLeave={handleMouseLeave}
					onMouseMove={handleMouseMove}
					onMouseUp={handleMouseUp}
					ref={scrollContainerRef}
				>
					<div className="flex w-max gap-6">
						{services.map((service, index) => {
							const Icon = service.icon;
							return (
								<div
									className="group relative flex h-[380px] w-[300px] select-none snap-start flex-col overflow-hidden rounded-2xl border border-border/60 bg-background shadow-sm transition-all duration-300 hover:shadow-md sm:h-[400px] sm:w-[320px]"
									key={index}
								>
									{/* Top Content Area */}
									<div className="relative z-20 flex h-[60%] items-start gap-4 p-6 pb-0 sm:p-8">
										<Icon
											className="h-7 w-7 shrink-0 text-brand-gold sm:h-8 sm:w-8"
											strokeWidth={1.5}
										/>
										<div className="flex flex-col">
											<h3 className="mb-3 font-bold text-foreground text-lg leading-tight sm:text-xl">
												{service.title}
											</h3>
											<p className="mb-5 text-secondary-foreground text-sm leading-relaxed sm:text-base">
												{service.description}
											</p>
											<Link
												className="inline-flex items-center gap-2 font-semibold text-brand-gold text-sm transition-colors hover:text-brand-gold-dark sm:text-base"
												draggable={false}
												href={`#service-${index}`}
												onClick={(e) => {
													if (isDragging.current) {
														e.preventDefault();
													}
												}}
											>
												Learn More
												<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
											</Link>
										</div>
									</div>

									{/* Bottom Image Area */}
									<div className="absolute right-0 bottom-0 left-0 z-0 h-[45%] overflow-hidden">
										{/* Gradient Overlay for smooth blend */}
										<div className="absolute top-0 right-0 left-0 z-10 h-16 bg-gradient-to-b from-background to-transparent" />

										<div className="relative h-full w-full">
											<Image
												alt={service.title}
												className="object-cover object-bottom opacity-90 transition-transform duration-700 group-hover:scale-105"
												draggable={false}
												fill
												src={service.image}
											/>
										</div>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
}

export default ServicesSection;
