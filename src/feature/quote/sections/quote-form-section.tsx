"use client";

import {
	ArrowRight,
	ArrowRightLeft,
	BadgeDollarSign,
	Calculator,
	Globe,
	Lock,
	PackageOpen,
	User,
	Zap,
} from "lucide-react";

export function QuoteFormSection() {
	return (
		<section className="py-10 sm:py-16" id="quote-form">
			<div className="container">
				<div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
					{/* Left: Form */}
					<div className="flex flex-col lg:col-span-8">
						<div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8 md:p-10">
							{/* Form Header */}
							<div className="mb-8 flex flex-col gap-4 border-gray-100 border-b pb-6 sm:flex-row sm:items-start sm:justify-between">
								<div className="flex items-start gap-4">
									<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-navy text-white">
										<Calculator className="h-6 w-6" />
									</div>
									<div className="flex flex-col">
										<h2 className="mb-1 font-bold text-brand-navy text-2xl sm:text-3xl md:text-4xl">
											Shipment Details
										</h2>
										<p className="text-gray-500 text-sm sm:text-base">
											Fill in the details below and we&apos;ll get back to you
											with the best quote.
										</p>
									</div>
								</div>
								<div className="text-gray-400 text-sm">* Required</div>
							</div>

							<form
								className="flex flex-col gap-8"
								onSubmit={(e) => e.preventDefault()}
							>
								{/* Core Details */}
								<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
									<div className="flex flex-col gap-2">
										<label className="font-semibold text-brand-navy text-sm">
											Service Type *
										</label>
										<select className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 text-sm outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold">
											<option value="">Select Service</option>
											<option value="air">Air Freight</option>
											<option value="sea">Sea Freight</option>
											<option value="land">Land Freight</option>
										</select>
									</div>
									<div className="flex flex-col gap-2">
										<label className="font-semibold text-brand-navy text-sm">
											Shipment Type *
										</label>
										<select className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 text-sm outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold">
											<option value="">Select Shipment Type</option>
											<option value="lcl">
												LCL (Less than Container Load)
											</option>
											<option value="fcl">FCL (Full Container Load)</option>
										</select>
									</div>
								</div>

								{/* Origin / Destination with Swap Icon */}
								<div className="flex flex-col gap-6 md:flex-row md:items-end md:gap-4">
									<div className="flex flex-1 flex-col gap-2">
										<label className="font-semibold text-brand-navy text-sm">
											From (Origin) *
										</label>
										<input
											className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 text-sm outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
											placeholder="City or Port"
											type="text"
										/>
									</div>

									{/* Swap Icon */}
									<div className="mb-3 hidden cursor-pointer items-center justify-center text-brand-navy transition-colors hover:text-brand-gold md:flex">
										<ArrowRightLeft className="h-6 w-6" />
									</div>

									<div className="flex flex-1 flex-col gap-2">
										<label className="font-semibold text-brand-navy text-sm">
											To (Destination) *
										</label>
										<input
											className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 text-sm outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
											placeholder="City or Port"
											type="text"
										/>
									</div>
								</div>

								{/* Date & Incoterms */}
								<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
									<div className="flex flex-col gap-2">
										<label className="font-semibold text-brand-navy text-sm">
											Cargo Ready Date *
										</label>
										<input
											className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 text-sm outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
											type="date"
										/>
									</div>
									<div className="flex flex-col gap-2">
										<label className="font-semibold text-brand-navy text-sm">
											Incoterms
										</label>
										<select className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 text-sm outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold">
											<option value="">Select Incoterms</option>
											<option value="exw">EXW (Ex Works)</option>
											<option value="fob">FOB (Free on Board)</option>
											<option value="cif">
												CIF (Cost, Insurance, Freight)
											</option>
										</select>
									</div>
								</div>

								{/* Divider Section: Cargo Details */}
								<div className="relative mt-4 flex items-center gap-4">
									<div className="flex items-center gap-3 text-brand-gold">
										<PackageOpen className="h-6 w-6" />
										<span className="font-bold text-brand-navy text-lg">
											Cargo Details
										</span>
									</div>
									<div className="h-px flex-1 bg-gray-200" />
								</div>

								{/* Cargo Dimensions / Weight */}
								<div className="grid grid-cols-1 gap-6 md:grid-cols-3">
									<div className="flex flex-col gap-2">
										<label className="font-semibold text-brand-navy text-sm">
											Packaging Type *
										</label>
										<select className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 text-sm outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold">
											<option value="">Select Packaging</option>
											<option value="pallets">Pallets</option>
											<option value="boxes">Boxes</option>
											<option value="crates">Crates</option>
										</select>
									</div>
									<div className="flex flex-col gap-2">
										<label className="font-semibold text-brand-navy text-sm">
											No. of Packages *
										</label>
										<input
											className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 text-sm outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
											placeholder="Eg. 5"
											type="number"
										/>
									</div>
									<div className="flex flex-col gap-2">
										<label className="font-semibold text-brand-navy text-sm">
											Total Weight *
										</label>
										<div className="flex w-full rounded-lg border border-gray-200 bg-white focus-within:border-brand-gold focus-within:ring-1 focus-within:ring-brand-gold">
											<input
												className="w-full rounded-l-lg bg-transparent px-4 py-3 text-gray-800 text-sm outline-none"
												type="number"
											/>
											<select className="rounded-r-lg border-gray-200 border-l bg-gray-50 px-3 text-gray-600 text-sm outline-none">
												<option value="kg">Kg</option>
												<option value="lbs">Lbs</option>
											</select>
										</div>
									</div>
								</div>

								{/* Dimensions LWH */}
								<div className="flex flex-col gap-2">
									<label className="font-semibold text-brand-navy text-sm">
										Dimensions (L x W x H)
									</label>
									<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
										<input
											className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 text-sm outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
											placeholder="Length (cm)"
											type="number"
										/>
										<input
											className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 text-sm outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
											placeholder="Width (cm)"
											type="number"
										/>
										<input
											className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 text-sm outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
											placeholder="Height (cm)"
											type="number"
										/>
									</div>
								</div>

								<div className="flex flex-col gap-2">
									<label className="font-semibold text-brand-navy text-sm">
										Cargo Description *
									</label>
									<textarea
										className="w-full resize-none rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-800 text-sm outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
										placeholder="Enter a brief description of your cargo"
										rows={3}
									/>
								</div>

								{/* Submit Row */}
								<div className="mt-4 flex w-full flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
									<button
										className="group flex w-fit items-center gap-3 rounded-lg bg-brand-navy px-8 py-4 font-semibold text-white transition-all hover:bg-brand-navy-light"
										type="submit"
									>
										Get Instant Quote
										<ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
									</button>
									<div className="flex items-center gap-3 text-gray-500">
										<Lock className="h-5 w-5 shrink-0" />
										<p className="text-xs sm:text-sm">
											Your information is secure and <br />
											will only be used for your request.
										</p>
									</div>
								</div>
							</form>
						</div>
					</div>

					{/* Right: Sidebars */}
					<div className="flex flex-col gap-8 lg:col-span-4">
						{/* Why Get a Quote Card */}
						<div className="rounded-2xl bg-brand-navy p-6 sm:p-8">
							<h3 className="mb-4 font-bold text-3xl text-white sm:text-4xl">
								Why Get a Quote From Us?
							</h3>
							<div className="mb-8 h-1 w-12 rounded-full bg-brand-gold" />

							<div className="flex flex-col gap-6">
								<div className="flex items-start gap-4">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/30 text-brand-gold">
										<BadgeDollarSign className="h-5 w-5" />
									</div>
									<div>
										<h4 className="mb-1 font-bold text-base text-white sm:text-lg">
											Competitive Rates
										</h4>
										<p className="text-gray-400 text-sm sm:text-base">
											Best prices for air, sea & land freight
										</p>
									</div>
								</div>
								<div className="flex items-start gap-4">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/30 text-brand-gold">
										<Globe className="h-5 w-5" />
									</div>
									<div>
										<h4 className="mb-1 font-bold text-base text-white sm:text-lg">
											Global Network
										</h4>
										<p className="text-gray-400 text-sm sm:text-base">
											Strong partnerships worldwide
										</p>
									</div>
								</div>
								<div className="flex items-start gap-4">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/30 text-brand-gold">
										<Zap className="h-5 w-5" />
									</div>
									<div>
										<h4 className="mb-1 font-bold text-base text-white sm:text-lg">
											Fast Response
										</h4>
										<p className="text-gray-400 text-sm sm:text-base">
											We aim to respond within 30 minutes
										</p>
									</div>
								</div>
								<div className="flex items-start gap-4">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/30 text-brand-gold">
										<User className="h-5 w-5" />
									</div>
									<div>
										<h4 className="mb-1 font-bold text-base text-white sm:text-lg">
											Expert Support
										</h4>
										<p className="text-gray-400 text-sm sm:text-base">
											Our team of logistics experts is here to help you
										</p>
									</div>
								</div>
							</div>
						</div>

						{/* What Happens Next Card */}
						<div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
							<h3 className="mb-6 font-bold text-brand-navy text-2xl sm:text-3xl">
								What Happens Next?
							</h3>

							<div className="flex flex-col gap-6">
								<div className="flex items-start gap-4">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 font-bold text-brand-navy">
										1
									</div>
									<div>
										<h4 className="mb-1 font-bold text-base text-brand-navy sm:text-lg">
											Submit Your Request
										</h4>
										<p className="text-gray-500 text-sm leading-relaxed sm:text-base">
											Fill in your shipment details and submit the form.
										</p>
									</div>
								</div>
								<div className="flex items-start gap-4">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 font-bold text-brand-navy">
										2
									</div>
									<div>
										<h4 className="mb-1 font-bold text-base text-brand-navy sm:text-lg">
											We Review & Calculate
										</h4>
										<p className="text-gray-500 text-sm leading-relaxed sm:text-base">
											Our team will review your request and find the best
											options.
										</p>
									</div>
								</div>
								<div className="flex items-start gap-4">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 font-bold text-brand-navy">
										3
									</div>
									<div>
										<h4 className="mb-1 font-bold text-base text-brand-navy sm:text-lg">
											Receive Your Quote
										</h4>
										<p className="text-gray-500 text-sm leading-relaxed sm:text-base">
											You&apos;ll receive a detailed quote within 30 minutes.
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default QuoteFormSection;
