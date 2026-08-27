"use client";

import Image from "next/image";
import Link from "next/link";

import { ArrowRight, Headset } from "lucide-react";

export function CtaSection() {
	return (
		<section className="relative z-20 w-full py-8 sm:py-12" id="cta">
			<div className="relative w-full overflow-hidden bg-[#0A0A0A] shadow-2xl">
				<div className="flex w-full flex-col lg:flex-row lg:items-center xl:px-[5%] 2xl:px-[10%]">
					{/* Left Image Area */}
					<div className="relative h-[250px] w-full shrink-0 sm:h-[350px] lg:h-[400px] lg:w-[45%] xl:w-[50%]">
						<Image
							alt="Ideal Expert Logistics"
							className="object-contain object-center p-4 lg:object-left lg:p-8"
							fill
							priority
							src="/images/cta.png"
						/>
					</div>

					{/* Content & Buttons Area */}
					<div className="relative z-10 flex flex-1 flex-col justify-center gap-6 p-8 sm:p-10 lg:p-12 xl:pr-16">
						{/* Text Content */}
						<div className="max-w-2xl">
							<h2 className="mb-4 font-bold text-3xl text-white leading-tight sm:text-4xl md:text-[2.5rem] lg:text-[2.75rem]">
								Ready to <span className="text-brand-gold">Simplify</span> Your
								Logistics?
							</h2>
							<p className="max-w-md text-sm text-white/70 leading-relaxed sm:text-base">
								Partner with Ideal Expert Cargo LLC and experience logistics
								solutions that deliver more value.
							</p>
						</div>

						{/* Action Buttons */}
						<div className="mt-2 flex w-full flex-col gap-4 sm:flex-row sm:items-center">
							<Link
								className="group flex items-center justify-between gap-4 rounded-xl bg-[#D4A346] px-6 py-4 font-semibold text-white shadow-lg transition-all hover:bg-[#c2933d] hover:shadow-[#D4A346]/20"
								href="/quote"
							>
								Get a Quote
								<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
							</Link>

							<Link
								className="group flex items-center justify-between gap-4 rounded-xl border border-[#D4A346]/60 bg-[#0A0A0A] px-6 py-4 font-semibold text-white transition-all hover:border-[#D4A346] hover:bg-white/5"
								href="/contact"
							>
								Talk to an Expert
								<Headset className="h-5 w-5 text-white/90 transition-colors group-hover:text-white" />
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default CtaSection;
