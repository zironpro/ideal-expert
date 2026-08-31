import type { Metadata } from "next";

import CompanyPage from "@/feature/company/company-page";

export const metadata: Metadata = {
	title: "About Our Global Logistics Company",
};

export default function Page() {
	return <CompanyPage />;
}
