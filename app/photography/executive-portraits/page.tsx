import type { Metadata } from 'next';
import { ServicePage } from '@/components/PhotographyServicePage';
import { photographyServices } from '@/lib/photography';
const service = photographyServices[2];
export const metadata: Metadata = {title: 'Executive Portrait Photographer in Lagos',description: service.description,alternates: {canonical: '/photography/executive-portraits'}};
export default function Page() { return <ServicePage service={service} />; }
