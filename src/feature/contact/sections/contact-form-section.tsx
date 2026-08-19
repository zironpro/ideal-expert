"use client";

import { ArrowRight, Globe, ShieldCheck, User, Zap } from "lucide-react";

export function ContactFormSection() {
	const reasons = [
		{
			icon: Zap,
			title: "Quick Response",
			description: "We respond to all inquiries within 24 working hours.",
		},
		{
			icon: User,
			title: "Expert Support",
			description:
				"Our logistics experts are here to provide the best solutions for your business.",
		},
		{
			icon: ShieldCheck,
			title: "Tailored Solutions",
			description:
				"We understand your needs and deliver customized logistics solutions.",
		},
		{
			icon: Globe,
			title: "Global Reach",
			description:
				"Connecting your business to the world with reliability and care.",
		},
	];

	return (
		<section className="py-10 sm:py-16" id="form-section">
			<div className="container">
				<div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
					{/* Left: Contact Form */}
					<div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm lg:col-span-7 xl:p-10">
						<h2 className="mb-2 font-bold text-2xl text-brand-navy sm:text-3xl">
							Send Us a Message
						</h2>
						<p className="mb-8 text-gray-500 text-sm sm:text-base">
							Fill out the form and our team will get back to you as soon as
							possible.
						</p>

						<form
							className="flex flex-col gap-6"
							onSubmit={(e) => e.preventDefault()}
						>
							<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
								<div>
									<label className="sr-only" htmlFor="fullName">
										Full Name *
									</label>
									<input
										className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-gray-800 text-sm placeholder:text-gray-400 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
										id="fullName"
										placeholder="Full Name *"
										required
										type="text"
									/>
								</div>
								<div>
									<label className="sr-only" htmlFor="companyName">
										Company Name
									</label>
									<input
										className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-gray-800 text-sm placeholder:text-gray-400 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
										id="companyName"
										placeholder="Company Name"
										type="text"
									/>
								</div>
							</div>

							<div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
								<div>
									<label className="sr-only" htmlFor="emailAddress">
										Email Address *
									</label>
									<input
										className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-gray-800 text-sm placeholder:text-gray-400 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
										id="emailAddress"
										placeholder="Email Address *"
										required
										type="email"
									/>
								</div>
								<div>
									<label className="sr-only" htmlFor="phoneNumber">
										Phone Number
									</label>
									<input
										className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-gray-800 text-sm placeholder:text-gray-400 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
										id="phoneNumber"
										placeholder="Phone Number"
										type="tel"
									/>
								</div>
							</div>

							<div>
								<label className="sr-only" htmlFor="subject">
									Subject *
								</label>
								<input
									className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-gray-800 text-sm placeholder:text-gray-400 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
									id="subject"
									placeholder="Subject *"
									required
									type="text"
								/>
							</div>

							<div>
								<label className="sr-only" htmlFor="message">
									Your Message *
								</label>
								<textarea
									className="w-full resize-none rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-gray-800 text-sm placeholder:text-gray-400 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
									id="message"
									placeholder="Your Message *"
									required
									rows={6}
								/>
							</div>

							<div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
								<button
									className="group flex w-fit items-center gap-2 rounded-lg bg-brand-gold px-8 py-3.5 font-medium text-white transition-all hover:bg-brand-gold-dark"
									type="submit"
								>
									Send Message
									<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
								</button>
								<div className="flex items-center gap-2 text-gray-500 text-xs">
									<ShieldCheck className="h-4 w-4 shrink-0 text-brand-gold" />
									<span>Your information is safe with us.</span>
								</div>
							</div>
						</form>
					</div>

					{/* Right: Why Contact Us */}
					<div className="flex flex-col rounded-2xl bg-brand-navy p-8 lg:col-span-5 xl:p-10">
						<h3 className="mb-4 font-bold text-3xl text-white sm:text-4xl">
							Why Contact Us?
						</h3>
						<div className="mb-10 h-1 w-12 rounded-full bg-brand-gold" />

						<div className="flex flex-col gap-8">
							{reasons.map((reason, idx) => (
								<div className="flex items-start gap-5" key={idx}>
									<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-brand-gold/30 text-brand-gold">
										<reason.icon className="h-5 w-5" strokeWidth={1.5} />
									</div>
									<div className="flex flex-col">
										<h4 className="mb-1 font-bold text-base text-white sm:text-lg">
											{reason.title}
										</h4>
										<p className="text-gray-400 text-sm leading-relaxed sm:text-base">
											{reason.description}
										</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default ContactFormSection;
