import {
	FileText,
	Plane,
	ShieldCheck,
	Ship,
	Truck,
	Globe,
	Clock,
	CheckCircle,
	Box,
	Package,
	TrendingUp,
	Search,
	MapPin,
	BadgeCheck,
	ShieldAlert,
	Anchor,
	PackageOpen,
	CircleDollarSign,
	LucideIcon,
} from "lucide-react";

export interface ServiceData {
	id: string;
	slug: string;
	title: string;
	description: string;
	icon: LucideIcon;
	image: string;
	link: string;

	// Slug Page Specific Fields
	slugImage: string;
	slugImageMobile?: string;
	heroDescription: string;
	stats: {
		icon: LucideIcon;
		title: string;
		description: string;
	}[];
	contentTitle: string;
	contentDescription: string;
	checkmarks: string[];
	subServices: {
		title: string;
		description: string;
		image: string;
		icon: LucideIcon;
	}[];
}

export const servicesData: ServiceData[] = [
	{
		id: "air-freight",
		slug: "air-freight",
		title: "Air Freight",
		description: "Fast and reliable air transportation for your time-sensitive shipments.",
		icon: Plane,
		image: "/images/air-freight.png",
		link: "/service-page/air-freight",
		slugImage: "/images/air-freight-slug.png",
		slugImageMobile: "/images/air-freight-mobile.png",
		heroDescription: "Fast, secure, and reliable air freight solutions to connect your business to the world. We deliver speed when it matters most.",
		stats: [
			{ icon: Globe, title: "Global Coverage", description: "200+ Destinations" },
			{ icon: Clock, title: "Fast Transit Time", description: "Priority & Express" },
			{ icon: ShieldCheck, title: "Secure Handling", description: "Highest Safety" },
			{ icon: Search, title: "Real-Time Tracking", description: "Complete Visibility" }
		],
		contentTitle: "Complete Air Freight Solutions for Your Business",
		contentDescription: "From urgent documents to high-value cargo, we provide tailored air freight services with speed, security, and reliability.",
		checkmarks: [
			"Express & priority air freight",
			"Door-to-door air delivery",
			"Global airport-to-airport services",
			"Temperature-controlled shipments",
			"Dangerous goods handling",
			"Customs clearance support",
			"Real-time tracking & notifications",
		],
		subServices: [
			{
				title: "Express Air Freight",
				description: "Time-critical shipments delivered fast with express and priority handling.",
				image: "/images/air-freight.png",
				icon: Clock
			},
			{
				title: "Airport-to-Airport",
				description: "Efficient airport-to-airport solutions with global carrier partnerships.",
				image: "/images/plane.png",
				icon: Package
			},
			{
				title: "Special Cargo Handling",
				description: "Expert handling of valuable, fragile, perishable, and dangerous goods.",
				image: "/images/container.webp",
				icon: ShieldAlert
			},
			{
				title: "Live Tracking",
				description: "Monitor your shipments in real-time with end-to-end visibility.",
				image: "/images/real-time-visibility.png",
				icon: MapPin
			}
		]
	},
	{
		id: "land-freight",
		slug: "land-freight",
		title: "Land Freight",
		description: "Efficient truckload and LTL delivery solutions across regions.",
		icon: Truck,
		image: "/images/land-freight.png",
		link: "/service-page/land-freight",
		slugImage: "/images/land-freight-slug.png",
		slugImageMobile: "/images/land-freight-mobile.png",
		heroDescription: "A seamless and efficient road transportation network that provides reliable delivery across the region, day and night.",
		stats: [
			{ icon: Truck, title: "Modern Fleet", description: "500+ Vehicles" },
			{ icon: Clock, title: "Punctual Delivery", description: "99% On-Time" },
			{ icon: MapPin, title: "Wide Coverage", description: "Regional & Cross-Border" },
			{ icon: Search, title: "GPS Tracking", description: "24/7 Monitoring" }
		],
		contentTitle: "Reliable Land Freight Services Tailored to You",
		contentDescription: "Whether you need full truckload (FTL) or less-than-truckload (LTL) services, our land freight solutions are built to be flexible and cost-effective.",
		checkmarks: [
			"Full Truckload (FTL) services",
			"Less-than-Truckload (LTL) consolidation",
			"Cross-border transportation",
			"Specialized heavy haulage",
			"Refrigerated transport options",
			"Last-mile delivery networks",
			"Real-time GPS tracking capabilities",
		],
		subServices: [
			{
				title: "FTL Transportation",
				description: "Dedicated trucks for your large shipments, ensuring direct and fast delivery.",
				image: "/images/truck.png",
				icon: Truck
			},
			{
				title: "LTL Consolidation",
				description: "Cost-effective solutions for smaller shipments by sharing truck space.",
				image: "/images/land-freight.png",
				icon: PackageOpen
			},
			{
				title: "Cross-Border Logistics",
				description: "Smooth transit across international borders with full documentation support.",
				image: "/images/feature-img.png",
				icon: Globe
			},
			{
				title: "Heavy Equipment Transport",
				description: "Specialized trailers and experienced drivers for oversized loads.",
				image: "/images/container-crane.png",
				icon: Box
			}
		]
	},
	{
		id: "sea-freight",
		slug: "sea-freight",
		title: "Sea Freight",
		description: "Cost-effective FCL & LCL ocean shipping with global coverage.",
		icon: Ship,
		image: "/images/sea-freight.png",
		link: "/service-page/sea-freight",
		slugImage: "/images/sea-freight-slug.png",
		slugImageMobile: "/images/sea-freight-mobile.png",
		heroDescription: "Economical and reliable ocean shipping solutions designed for large-volume global trade. We navigate the complexities so you don't have to.",
		stats: [
			{ icon: Ship, title: "Major Ports", description: "Global Network" },
			{ icon: TrendingUp, title: "Cost-Effective", description: "Optimized Rates" },
			{ icon: ShieldCheck, title: "Safe Stowage", description: "Damage-Free" },
			{ icon: FileText, title: "Full Clearance", description: "Hassle-Free" }
		],
		contentTitle: "Global Ocean Freight Solutions for Every Volume",
		contentDescription: "From full container loads to specialized breakbulk, our strong partnerships with major shipping lines help secure capacity, competitive rates, and reliable transit times.",
		checkmarks: [
			"Full Container Load (FCL)",
			"Less-than-Container Load (LCL)",
			"Roll-on/Roll-off (RoRo) shipping",
			"Breakbulk and oversized cargo",
			"Port-to-port and door-to-door delivery",
			"Vessel chartering services",
			"Marine insurance coverage",
		],
		subServices: [
			{
				title: "FCL Shipping",
				description: "Exclusive use of a container for maximum security and efficiency.",
				image: "/images/container.webp",
				icon: Box
			},
			{
				title: "LCL Consolidation",
				description: "Pay only for the space you need with our weekly consolidation services.",
				image: "/images/sea-freight.png",
				icon: Package
			},
			{
				title: "Project Cargo",
				description: "Tailored ocean transport for heavy, out-of-gauge, and complex shipments.",
				image: "/images/ship.png",
				icon: Anchor
			},
			{
				title: "Marine Insurance",
				description: "Comprehensive coverage protecting your goods against transit risks.",
				image: "/images/why-choose-us.png",
				icon: ShieldCheck
			}
		]
	},
	{
		id: "customs-clearance",
		slug: "customs-clearance",
		title: "Customs Clearance",
		description: "Smooth and compliant customs processing to keep your business moving.",
		icon: ShieldCheck,
		image: "/images/custom-clearance.png",
		link: "/service-page/customs-clearance",
		slugImage: "/images/customs-clearance-slug.png",
		slugImageMobile: "/images/customs-clearance-mobile.png",
		heroDescription: "Navigate complex regulatory requirements effortlessly with our expert customs brokerage services, ensuring your shipments are never delayed.",
		stats: [
			{ icon: BadgeCheck, title: "Fully Licensed", description: "Certified Brokers" },
			{ icon: Clock, title: "Fast Clearance", description: "Same-Day Processing" },
			{ icon: FileText, title: "Compliance-Focused", description: "Reduced Risk of Penalties" },
			{ icon: Globe, title: "Global Expertise", description: "International Rules" }
		],
		contentTitle: "Expert Customs Brokerage and Compliance",
		contentDescription: "Our licensed customs brokers stay up-to-date with the latest trade regulations and tariffs, taking the stress out of cross-border shipments and mitigating compliance risks.",
		checkmarks: [
			"Import and export customs clearance",
			"Tariff classification & valuation",
			"Duty and tax calculation",
			"Regulatory compliance consulting",
			"Free trade agreement processing",
			"Temporary import arrangements",
			"Customs bond processing",
		],
		subServices: [
			{
				title: "Import Clearance",
				description: "Rapid processing of inbound shipments to avoid demurrage and delays.",
				image: "/images/custom-clearance.png",
				icon: CheckCircle
			},
			{
				title: "Export Declarations",
				description: "Accurate preparation and filing of export documentation in compliance with destination-country regulations.",
				image: "/images/documentation-support.png",
				icon: FileText
			},
			{
				title: "Trade Consulting",
				description: "Strategic advice on tariffs, quotas, and trade agreements to lower costs.",
				image: "/images/we-work.png",
				icon: TrendingUp
			},
			{
				title: "Duty Drawbacks",
				description: "Assistance in claiming refunds on duties paid for eligible imported goods.",
				image: "/images/how-we-work.png",
				icon: CircleDollarSign
			}
		]
	},
	{
		id: "documentation-support",
		slug: "documentation-support",
		title: "Documentation Support",
		description: "Comprehensive assistance with all your shipping and trade paperwork.",
		icon: FileText,
		image: "/images/documentation-support.png",
		link: "/service-page/documentation-support",
		slugImage: "/images/documentation-support-slug.png",
		slugImageMobile: "/images/document-support-mobile.png",
		heroDescription: "Eliminate the administrative burden of international trade. We handle the paperwork so you can focus on growing your core business.",
		stats: [
			{ icon: FileText, title: "Error-Free", description: "100% Accuracy" },
			{ icon: ShieldCheck, title: "Legal Compliance", description: "All Regulations Met" },
			{ icon: Clock, title: "Fast Processing", description: "Digital Workflows" },
			{ icon: Box, title: "All Cargo Types", description: "Versatile Support" }
		],
		contentTitle: "Seamless Documentation for Global Trade",
		contentDescription: "Missing or incorrect paperwork is the leading cause of shipping delays. Our dedicated documentation team ensures every form, certificate, and bill is accurately prepared.",
		checkmarks: [
			"Bill of Lading (B/L) preparation",
			"Commercial invoice & packing lists",
			"Certificates of Origin processing",
			"Letter of Credit compliance",
			"Dangerous goods declarations",
			"Insurance certificates",
			"Legalization & consular services",
		],
		subServices: [
			{
				title: "Letters of Credit",
				description: "Expert handling of bank documentation to ensure prompt payment.",
				image: "/images/documentation-support.png",
				icon: FileText
			},
			{
				title: "Certificates of Origin",
				description: "Preparation, processing, and stamping of necessary origin documents from chambers of commerce.",
				image: "/images/feature-img.png",
				icon: BadgeCheck
			},
			{
				title: "Consular Legalization",
				description: "Navigating embassy requirements for document authentication.",
				image: "/images/global-network.png",
				icon: ShieldCheck
			},
			{
				title: "Digital Archiving",
				description: "Secure digital storage of all your shipping documents for easy retrieval.",
				image: "/images/real-time-visibility.png",
				icon: Search
			}
		]
	},
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
	return servicesData.find((service) => service.slug === slug);
}
