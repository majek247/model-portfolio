import type { Metadata } from 'next';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { photographyServices, nutzyImages } from '@/lib/photography';
import { Process, Questions, Enquiry } from '@/components/CreativeSections';

const service = photographyServices[1];
const project = '/photography/product-photography/nutzy-ayo';

export const metadata: Metadata = {
  title: 'Product Photographer in Lagos',
  description: service.description,
  alternates: { canonical: '/photography/product-photography' },
};

export default function ProductPhotographyPage() {
  return (
    <main id="main" className="creative-page product-landing">
      <section className="creative-intro shell">
        <Link className="creative-link" href="/freelance-photographer-in-lagos">← All photography services</Link>
        <p className="eyebrow">Photography / Lagos</p>
        <h1>Product photography.</h1>
        <p>{service.description}</p>
        <a className="creative-button" href="#booking">Request a quote ↗</a>
      </section>
      <section className="creative-section shell">
        <p className="eyebrow">01 / Services</p>
        <h2>What we can create.</h2>
        <div className="creative-process">
          {service.examples.map((example, i) => <div key={example}><p className="eyebrow">0{i + 1}</p><h3>{example}</h3></div>)}
        </div>
      </section>
      <section id="work" className="creative-section shell">
        <p className="eyebrow">02 / Portfolio</p>
        <h2>Selected product projects.</h2>
        <p className="creative-lead">Explore the creative brief, visual direction and campaign imagery behind each project.</p>
        <Link id="nutzy-ayo" href={project} className="creative-feature">
          <Photo photo={nutzyImages[0]} />
          <div>
            <p className="eyebrow">Food &amp; beverage / Independent AI-assisted concept</p>
            <h3>Nutzy × Ayò.</h3>
            <p>A familiar game, a shared snack and everyday family moments.</p>
            <span className="creative-link" style={{marginTop:20}}>View full case study ↗</span>
          </div>
        </Link>
      </section>
      <Process />
      <section id="pricing" className="creative-section shell">
        <p className="eyebrow">04 / Pricing</p>
        <h2>Request a tailored quote.</h2>
        <p className="creative-lead">{service.scope} Pricing is agreed based on the brief, production requirements, final assets and usage.</p>
        <a className="creative-button" href="#booking">Discuss your project ↗</a>
      </section>
      <Questions photographyOnly />
      <Enquiry service={service.title} />
      <style>{`
        .product-landing .shell { width:min(90%,1460px); max-width:none; padding-inline:0; margin-inline:auto; }
        @media(max-width:700px){.product-landing .shell{width:calc(100% - 40px);padding-inline:0;}}
      `}</style>
    </main>
  );
}
