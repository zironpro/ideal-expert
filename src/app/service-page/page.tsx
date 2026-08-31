import type { Metadata } from "next";
import ServicePage from "@/feature/services/service-page"

export const metadata: Metadata = {
	title: "Comprehensive Freight & Logistics Services",
};

export default function Page() {
  return <ServicePage />
}
