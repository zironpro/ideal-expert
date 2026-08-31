import type { Metadata } from "next";
import QuotePage from "@/feature/quote/quote-page";

export const metadata: Metadata = {
	title: "Request a Freight Quote",
};

export default function Page() {
	return <QuotePage />;
}
