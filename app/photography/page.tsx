import type { Metadata } from 'next';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { Services, Process, Questions, Enquiry } from '@/components/CreativeSections';
import { photographyServices, nutzyImages } from '@/lib/photography';

export const metadata: Metadata = {
 title: 'Photographer in Lagos, Nigeria', description: 'Fashion editorials, commercial product photography and executive portraits. Explore photography services by Muiz Thomas.', alternates: { canonical: '/photography' },
};
export default function PhotographyPage() {
 return <main id="main" className="creative-page">
  <section className="creative-photo-hero shell"><div><p className="eyebrow">Photography / Lagos, Nigeria</p><h1>Photography for brands, products <i>&amp;</i> people.</h1><p>From fashion stories to commercial product campaigns and executive portraits, I develop visual concepts around the brief.</p><a className="creative-button" href="#booking">Enquire about a shoot ↗</a></div><div className="creative-hero-photo"><Photo photo={nutzyImages[0]} priority/><span>Nutzy × Ayò / Self-initiated AI-assisted concept</span></div></section>
  <section id="work" className="creative-section shell"><p className="eyebrow">01 / Photography services</p><h2>Three ways to work together.</h2><Services /></section>
  <section className="creative-section shell"><p className="eyebrow">02 / Featured concept</p><h2>Nutzy × Ayò.</h2><Link href="/photography/product-photography#nutzy-ayo" className="creative-feature"><Photo photo={nutzyImages[1]} /><div><p className="eyebrow">Self-initiated / AI-assisted concept</p><h3>Who ate the winning move?</h3><span>View product portfolio ↗</span></div></Link></section>
  <Process />
  <section id="pricing" className="creative-section shell"><p className="eyebrow">04 / Packages &amp; pricing</p><h2>Photography, scoped to your brief.</h2><div className="creative-prices">{photographyServices.map(s=><div key={s.slug}><h3>{s.title}</h3><p className="creative-price">Request a quote</p><p>{s.scope}</p><Link className="creative-link" href={`/photography/${s.slug}`}>View service ↗</Link></div>)}</div></section>
  <Questions photographyOnly />
  <Enquiry service="Photography" />
 </main>;
}
