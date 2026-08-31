import type { Metadata } from "next";
import { servicesData, getServiceBySlug } from "@/feature/services/data/services";
import SlugPage from "@/feature/services/slug/slug-page";

interface ServicePageProps {
	params: Promise<{
		slug: string;
	}>;
}

export function generateStaticParams() {
	return servicesData.map((service) => ({
		slug: service.slug,
	}));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
	const { slug } = await params;
	const service = getServiceBySlug(slug);
	
	return {
		title: service?.title || "Service Details",
		description: service?.description || "Detailed information about our logistics service.",
	};
}

export default async function ServiceDetailsPage({ params }: ServicePageProps) {
	const { slug } = await params;
	
	return <SlugPage slug={slug} />;
}
