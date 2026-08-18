import { servicesData } from "@/feature/services/data/services";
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

export default async function ServiceDetailsPage({ params }: ServicePageProps) {
	const { slug } = await params;
	
	return <SlugPage slug={slug} />;
}
