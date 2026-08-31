import type { Metadata } from "next";
import { HomePage } from "@/feature/home/home-page";

export const metadata: Metadata = {
	title: "Premier Freight & Logistics in Dubai",
};

export default function Home() {
	return <HomePage />;
}

