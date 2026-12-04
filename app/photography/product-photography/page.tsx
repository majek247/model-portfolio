import type { Metadata } from 'next';
import { ServicePage } from '@/components/PhotographyServicePage';
import { photographyServices } from '@/lib/photography';
const service = photographyServices[1];
export const metadata: Metadata = {title: 'Product Photographer in Lagos',description: service.description,alternates: {canonical: '/photography/product-photography'}};
export default function Page() { return <ServicePage service={service} />; }
