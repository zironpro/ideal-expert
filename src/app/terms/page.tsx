import type { Metadata } from "next";
import TermsPage from "@/feature/terms/terms-page";

export const metadata: Metadata = {
	title: "Terms & Conditions",
};

export default function Page() {
	return <TermsPage />;
}
