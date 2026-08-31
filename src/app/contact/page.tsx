import type { Metadata } from "next";
import ContactPage from "@/feature/contact/contact-page";

export const metadata: Metadata = {
	title: "Contact Our Logistics Experts in Dubai",
};

export default function Page() {
	return <ContactPage />;
}
