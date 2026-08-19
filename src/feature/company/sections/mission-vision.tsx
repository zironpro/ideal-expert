import { Check, Eye, Gem, Target } from "lucide-react";

export function MissionVision() {
	return (
		<section className="relative bg-white py-10 sm:py-16">
			<div className="container">
				{/* Section Header */}
				<div className="mx-auto mb-16 max-w-2xl text-center">
					<h3 className="mb-3 font-semibold text-brand-gold text-sm uppercase tracking-widest">
						WHO WE ARE
					</h3>
					<h2 className="mb-6 font-bold text-3xl text-brand-navy leading-tight sm:text-4xl md:text-5xl">
						Our Mission, Vision & Values
					</h2>
					<p className="text-gray-600 text-sm leading-relaxed sm:text-base">
						We are driven by a purpose to simplify logistics and create value
						for our clients, people, and communities.
					</p>
				</div>

				{/* 3 Columns */}
				<div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8 lg:divide-x lg:divide-gray-100">
					{/* Mission */}
					<div className="flex flex-col items-center text-center lg:items-start lg:pr-8 lg:text-left">
						<div className="mb-4 flex flex-col items-center gap-3 lg:mb-6 lg:flex-row lg:gap-4">
							<div className="flex text-brand-gold">
								<Target className="h-12 w-12 lg:h-10 lg:w-10" strokeWidth={1.5} />
							</div>
							<h3 className="font-bold text-brand-navy text-xl">Our Mission</h3>
						</div>
						<p className="text-gray-600 text-sm leading-relaxed sm:text-base">
							To deliver end-to-end logistics solutions with excellence,
							ensuring our clients&apos; cargo reaches its destination safely,
							on time, every time.
						</p>
					</div>

					{/* Vision */}
					<div className="flex flex-col items-center text-center lg:items-start lg:px-8 lg:text-left">
						<div className="mb-4 flex flex-col items-center gap-3 lg:mb-6 lg:flex-row lg:gap-4">
							<div className="flex text-brand-gold">
								<Eye className="h-12 w-12 lg:h-10 lg:w-10" strokeWidth={1.5} />
							</div>
							<h3 className="font-bold text-brand-navy text-xl">Our Vision</h3>
						</div>
						<p className="text-gray-600 text-sm leading-relaxed sm:text-base">
							To be a globally trusted logistics partner, setting new benchmarks
							in efficiency, innovation, and customer satisfaction.
						</p>
					</div>

					{/* Values */}
					<div className="flex flex-col items-center text-center lg:items-start lg:pl-8 lg:text-left">
						<div className="mb-4 flex flex-col items-center gap-3 lg:mb-6 lg:flex-row lg:gap-4">
							<div className="flex text-brand-gold">
								<Gem className="h-12 w-12 lg:h-10 lg:w-10" strokeWidth={1.5} />
							</div>
							<h3 className="font-bold text-brand-navy text-xl">Our Values</h3>
						</div>
						<ul className="flex w-fit flex-col gap-3 text-left">
							{[
								"Integrity in every action",
								"Commitment to our clients",
								"Excellence in service",
								"Innovation for better solutions",
								"Respect for people and the planet",
							].map((value, idx) => (
								<li className="flex items-start gap-3" key={idx}>
									<Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
									<span className="text-gray-600 text-sm sm:text-base">
										{value}
									</span>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
}

export default MissionVision;
