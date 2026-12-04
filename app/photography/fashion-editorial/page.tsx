import type { Metadata } from 'next';
import { ServicePage } from '@/components/PhotographyServicePage';
import { photographyServices } from '@/lib/photography';
const service = photographyServices[0];
export const metadata: Metadata = {title: 'Fashion & Editorial Photographer in Lagos',description: service.description,alternates: {canonical: '/photography/fashion-editorial'}};
export default function Page() { return <ServicePage service={service} />; }
