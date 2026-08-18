import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowRight, CheckCircle2, Headset } from "lucide-react";

import CtaSection from "@/feature/home/sections/cta-section";
import { getServiceBySlug } from "@/feature/services/data/services";

interface SlugPageProps {
	slug: string;
}

export default function SlugPage({ slug }: SlugPageProps) {
	const service = getServiceBySlug(slug);

	if (!service) {
		notFound();
	}

	return (
		<main className="min-h-screen bg-white">
			{/* Hero Section */}
			<section className="relative flex min-h-[80vh] w-full items-center pt-20 lg:min-h-screen">
				{/* Background Image Layer */}
				<div className="absolute inset-0 z-0">
					<Image
						alt={`${service.title} Hero Background`}
						className="-z-10 object-cover object-center opacity-30 md:opacity-100"
						fill
						priority
						src={service.slugImage}
					/>
					{/* Gradient overlay to ensure text readability on mobile and small screens */}
					<div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent md:w-2/3" />
				</div>

				<div className="container relative z-10 py-12">
					{/* Hero Content */}
					<div className="max-w-2xl lg:max-w-3xl">
						<h3 className="mb-4 font-semibold text-brand-gold text-sm uppercase tracking-widest">
							OUR SERVICES
						</h3>
						<h1 className="mb-6 font-medium text-5xl text-brand-navy leading-tight sm:text-6xl lg:text-7xl">
							{service.title} <br />
							<span className="text-brand-gold">Solutions</span>
						</h1>
						<p className="mb-10 max-w-lg text-gray-600 text-lg leading-relaxed sm:text-xl">
							{service.heroDescription}
						</p>

						{/* Action Buttons */}
						<div className="mb-8 flex flex-wrap items-center gap-4">
							<Link
								className="group flex w-fit items-center gap-2 rounded-lg bg-brand-gold px-8 py-3.5 font-medium text-primary-foreground shadow-sm transition-colors hover:bg-brand-gold-dark"
								href="#quote"
							>
								Get a Quote
								<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
							</Link>
							<Link
								className="group flex w-fit items-center gap-2 rounded-lg border border-border bg-background px-8 py-3.5 font-medium text-foreground shadow-sm transition-colors hover:border-brand-gold hover:text-brand-gold"
								href="#contact"
							>
								Talk to an Expert
								<Headset className="h-5 w-5 text-brand-gold transition-transform group-hover:scale-110" />
							</Link>
						</div>
					</div>
				</div>
			</section>

			{/* Stats Bar */}
			<section className="relative z-30 border-gray-100 border-y bg-white">
				<div className="container">
					<div className="grid grid-cols-1 divide-y divide-gray-100 md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4">
						{service.stats.map((stat, index) => (
							<div
								className="flex items-center gap-4 px-6 py-8 lg:px-8"
								key={index}
							>
								<div className="flex h-12 w-12 shrink-0 items-center justify-center text-brand-gold">
									<stat.icon className="h-10 w-10" strokeWidth={1.2} />
								</div>
								<div className="flex flex-col">
									<h4 className="font-bold text-[15px] text-brand-navy sm:text-base">
										{stat.title}
									</h4>
									<p className="text-gray-500 text-xs sm:text-sm">
										{stat.description}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Details Section */}
			<section className="bg-[#FAF9F6] py-16 md:py-24">
				<div className="container">
					<div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
						{/* Left Column (Text & Checkmarks) */}
						<div className="flex flex-col lg:col-span-5">
							<h3 className="mb-4 font-semibold text-brand-gold text-sm uppercase tracking-widest">
								WHAT WE OFFER
							</h3>
							<h2 className="mb-6 font-bold text-3xl text-brand-navy leading-tight sm:text-4xl md:text-5xl">
								{service.contentTitle}
							</h2>
							<p className="mb-8 text-sm text-gray-600 leading-relaxed sm:text-base">
								{service.contentDescription}
							</p>

							<ul className="space-y-4">
								{service.checkmarks.map((check, index) => (
									<li className="flex items-start gap-3" key={index}>
										<CheckCircle2 className="h-6 w-6 shrink-0 text-brand-gold" />
										<span className="font-medium text-gray-700">{check}</span>
									</li>
								))}
							</ul>
						</div>

						{/* Right Column (2x2 Grid) */}
						<div className="lg:col-span-7">
							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
								{service.subServices.map((sub, index) => (
									<div
										className="group relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[3/2] lg:aspect-[4/3]"
										key={index}
									>
										{/* Background Image */}
										<Image
											alt={sub.title}
											className="object-cover transition-transform duration-700 group-hover:scale-110"
											fill
											src={sub.image}
										/>

										{/* Dark Overlay */}
										<div className="absolute inset-0 bg-black/60 transition-colors duration-300 group-hover:bg-black/50" />

										{/* Content */}
										<div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
											<div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand-gold shadow-md">
												<sub.icon className="h-6 w-6" />
											</div>
											<h4 className="mb-2 font-bold text-lg text-white md:text-xl">
												{sub.title}
											</h4>
											<p className="text-sm text-white/80 leading-relaxed md:text-base">
												{sub.description}
											</p>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Call to Action */}
			<CtaSection />
		</main>
	);
}
