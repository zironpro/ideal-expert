import { Plane, Ship, Truck } from "lucide-react";

export const freightData = [
	{
		id: "air",
		title: "Air Freight",
		icon: Plane,
		videoWebm: "/video/air.webm",
		videoMp4: "/video/air.mov",
		headline: "Fast & Express Air Cargo Logistics",
		subtitle:
			"Express global air charter and priority freight forwarding solutions ensuring time-critical shipments reach any airport destination worldwide.",
	},
	{
		id: "land",
		title: "Land Freight",
		icon: Truck,
		videoWebm: "/video/land.webm",
		videoMp4: "/video/land.mp4",
		headline: "Overland Trucking & Ground Transport",
		subtitle:
			"Flexible cross-border trucking, FTL & LTL heavy transport, and seamless door-to-door ground distribution across major international trade corridors.",
	},
	{
		id: "sea",
		title: "Sea Freight",
		icon: Ship,
		videoWebm: "/video/sea-fright.webm",
		videoMp4: "/video/sea-fright.mp4",
		headline: "Seamless Ocean Freight & Global Cargo Solutions",
		subtitle:
			"Empowering global trade with end-to-end container logistics, customs clearance, and real-time tracking across 100+ worldwide ports.",
	},
];
