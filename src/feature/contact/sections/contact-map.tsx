export function ContactMap() {
	return (
		<section className="pb-16 md:pb-24">
			<div className="container">
				<div className="relative w-full overflow-hidden rounded-2xl sm:h-[400px] lg:h-[500px]">
					{/* Map Background - Interactive */}
					<div className="absolute inset-0 bg-[#E5E0D8]">
						<iframe
							allowFullScreen
							className="h-full w-full border-0"
							loading="lazy"
							referrerPolicy="no-referrer-when-downgrade"
							src="https://maps.google.com/maps?q=HDS+Business+Center+JLT+Dubai&t=&z=14&ie=UTF8&iwloc=&output=embed"
							title="Ideal Expert Cargo LLC Location"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}

export default ContactMap;
