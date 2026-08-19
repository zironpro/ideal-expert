"use client";

import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "lucide-react";
import { servicesData } from "../data/services";

export function LogisticsServices() {
	return (
		<section className="bg-[#FAF9F6] py-10 sm:py-16">
			<div className="container">
				{/* Section Header */}
				<div className="mx-auto mb-16 max-w-3xl text-center">
					<h3 className="mb-3 font-semibold text-brand-gold text-sm uppercase tracking-widest">
						Our Capabilities
					</h3>
					<h2 className="mb-6 font-bold text-3xl text-brand-navy leading-tight sm:text-4xl md:text-5xl">
						End-to-End Logistics Solutions
					</h2>
					<p className="text-gray-600 text-sm leading-relaxed sm:text-base">
						We offer a wide range of logistics services tailored to meet your
						unique business needs.
					</p>
				</div>

				{/* Services Grid */}
				<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
					{servicesData.map((service) => (
						<div
							className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-[0_8px_30px_-10px_rgba(0,0,0,0.1)] sm:flex-row"
							key={service.id}
						>
							{/* Image Section */}
							<div className="relative h-56 w-full overflow-hidden sm:h-auto sm:w-2/5">
								<Image
									alt={service.title}
									className="object-cover transition-transform duration-500 group-hover:scale-105"
									fill
									src={service.image}
								/>
							</div>

							{/* Content Section */}
							<div className="flex flex-1 flex-col p-6 sm:p-8">
								{/* Icon */}
								<div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-brand-gold/30 bg-white text-brand-gold shadow-sm transition-colors group-hover:bg-brand-gold group-hover:text-white">
									<service.icon className="h-6 w-6" />
								</div>

								{/* Text */}
								<h3 className="mb-3 font-bold text-brand-navy text-lg leading-tight sm:text-xl">
									{service.title}
								</h3>
								<p className="mb-6 flex-1 text-gray-500 text-sm leading-relaxed sm:text-base">
									{service.description}
								</p>

								{/* Action Link */}
								<Link
									className="mt-auto inline-flex items-center gap-2 font-semibold text-brand-gold text-sm transition-colors hover:text-brand-gold-dark"
									href={service.link}
								>
									Learn More
									<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
								</Link>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default LogisticsServices;
