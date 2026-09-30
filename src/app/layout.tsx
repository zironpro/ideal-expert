import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WhatsappButton } from "@/components/layout/whatsapp-button";
import "./globals.css";

const outfit = Outfit({
	variable: "--font-outfit",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700", "800", "900"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
	variable: "--font-plus-jakarta",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
	title: {
		template: "%s | Ideal Expert Cargo LLC",
		default: "Ideal Expert Cargo LLC",
	},
	description:
		"Reliable freight forwarding, customs clearance, and global logistics solutions. Partner with Ideal Expert Cargo LLC for seamless end-to-end supply chain management.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			className={`${outfit.variable} ${plusJakartaSans.variable} h-full antialiased`}
			lang="en"
		>
			<body className="flex min-h-full flex-col font-sans">
				<Navbar />
				{children}
				<Footer />
				<WhatsappButton />
			</body>
		</html>
	);
}
