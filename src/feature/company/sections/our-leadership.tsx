import Image from "next/image";

export function OurLeadership() {
	const leaders = [
		{
			name: "John Doe",
			title: "Founder & CEO",
			description:
				"Visionary leader with over 15 years of experience in global logistics and supply chain management.",
			image: "/images/john-doe.png",
		},
		{
			name: "Jane Smith",
			title: "COO",
			description:
				"Expert in operations excellence with a strong focus on efficiency and customer satisfaction.",
			image: "/images/jane-smith.png",
		},
		{
			name: "Robert Johnson",
			title: "Head of Finance",
			description:
				"Ensures financial stability and supports sustainable growth through smart financial planning.",
			image: "/images/robert-johnson.png",
		},
	];

	return (
		<section className="bg-white py-10 sm:py-16">
			<div className="container">
				{/* Section Header */}
				<div className="mx-auto mb-16 max-w-3xl text-center">
					<h3 className="mb-3 font-semibold text-brand-gold text-sm uppercase tracking-widest">
						OUR LEADERSHIP
					</h3>
					<h2 className="font-bold text-3xl text-brand-navy leading-tight sm:text-4xl md:text-5xl">
						Experienced Leaders. Stronger Together.
					</h2>
				</div>

				{/* Leadership Grid */}
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6 lg:grid-cols-3">
					{leaders.map((leader, index) => (
						<div
							className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
							key={index}
						>
							{/* Image Side */}
							<div className="relative aspect-[4/5] w-full bg-[#E5E0D8]">
								<Image
									alt={leader.name}
									className="object-cover object-top"
									fill
									src={leader.image}
								/>
							</div>

							{/* Content Side */}
							<div className="flex flex-col items-center p-6 text-center">
								<h4 className="mb-1 font-bold text-brand-navy text-base sm:text-lg">
									{leader.name}
								</h4>
								<p className="font-medium text-brand-gold text-sm sm:text-base">
									{leader.title}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default OurLeadership;
