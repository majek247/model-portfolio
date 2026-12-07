import MuizPortfolioViewer from '@/components/MuizPortfolioViewer';
import type { Metadata } from 'next';
import Image from 'next/image';
import Photo from '@/components/Photo';
import { Enquiry } from '@/components/CreativeSections';

const pageUrl = '/photography/fashion-editorial';

export const metadata: Metadata = {
  title: {
    absolute: 'Fashion & Editorial Photographer in Lagos | Muiz Thomas',
  },
  description:
    'Hire a fashion photographer in Lagos for designer lookbooks, fashion campaigns, magazine editorials and editorial portraits. Explore my portfolio and request a quote.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Fashion & Editorial Photographer in Lagos | Muiz Thomas',
    description:
      'Fashion photography for clothing brands, designers, publications and creative teams in Lagos, Nigeria.',
    url: pageUrl,
    type: 'website',
    images: [
      {
        url: '/images/photography/fashion-editorial/danfo/danfoconcept1.png',
        alt: 'Danfo fashion editorial concept by Muiz Thomas',
      },
    ],
  },
};

const projects = [
  {
    slug: 'danfo',
   title: 'Danfo',
category: 'Lagos-inspired fashion editorial',
    cover: {
      src: '/images/photography/fashion-editorial/danfo/danfoconcept1.png',
      alt: 'Danfo fashion editorial inspired by Lagos',
    },
  },
];

const packages = [
  {
    number: '01',
    category: 'Small projects',
    title: 'Mini Fashion Shoot',
    price: '₦85,000',
    duration: 'Up to 2 hours',
    featured: false,

 features: [
  'Up to 3 fashion looks',
  '6 professionally retouched images',
  'Photography of one model',
  'One lighting setup',
  'Model and posing direction',
  'High-resolution digital files',
  'Delivery within 5–7 working days',
],


  },
  {
    number: '02',
    category: 'Collections',
    title: 'Half-Day Shoot',
    price: '₦150,000',
    duration: 'Up to 4 hours',
    featured: true,


 features: [
  'Up to 6 fashion looks',
  '12 professionally retouched images',
  'Photography of up to two models',
  'Moodboard and shot list',
  'Creative and model direction',
  'High-resolution digital files',
  'Delivery within 7 working days',
],
  
},
  {
    number: '03',
    category: 'Campaigns',
    title: 'Full-Day Shoot',
    price: '₦280,000',
    duration: 'Up to 8 hours',
    featured: false,
features: [
  'Up to 10 fashion looks',
  '20 professionally retouched images',
  'Creative concept development',
  'Creative and model direction',
  'Pre-production planning',
  'Digital and print-ready files',
  'Delivery within 10 working days',
],


  },
];

const process = [
  {
    number: '01',
    title: 'The creative brief',
    description:
      'We discuss your collection, the number of looks, campaign objectives and where the images will appear. Share your brand guidelines and any visual references you have.',
    image: '/images/photography/process/brief.webp',
    alt: 'Fashion photography brief and campaign planning',
  },
  {
    number: '02',
    title: 'Creative direction',
    description:
      'I develop the moodboard and shot list based on your collection. We agree on casting, styling, lighting and location requirements before the shoot.',
    image: '/images/photography/process/direction.webp',
    alt: 'Fashion editorial moodboard and styling references',
  },
  {
    number: '03',
    title: 'Shoot day',
    description:
      'I direct the models, lighting and compositions, paying attention to garment fit, fabric details and movement. We review the photographs as we work through each look.',
    image: '/images/photography/process/shoot.webp',
    alt: 'Muiz Thomas directing a fashion photography shoot',
  },
  {
    number: '04',
    title: 'Final images',
    description:
      'We select the strongest photographs from the shoot. I refine skin tones, garment colours and image details before delivering the files in your required formats.',
    image: '/images/photography/process/editing.webp',
    alt: 'Fashion editorial photography retouching and image selection',
  },
];

const questions: [string, string, string?, string?][] = [
  [
    'What should I look for when hiring a fashion photographer in Lagos?',
    'Start with their portfolio. Look at how they photograph different fabrics, direct models and capture the details of an outfit. Ask whether they can help develop your creative concept or work with an existing one. Before booking, confirm the shoot duration, number of edited images, turnaround time and what the price covers.',
  ],
  [
    'How much does a fashion photographer in Lagos charge?',
    'My rates start at ₦85,000 for a two-hour fashion shoot, ₦150,000 for a half-day and ₦280,000 for a full day. Each package includes photography, model direction and a set number of retouched images. Studio rental, models, makeup and styling are paid for separately, depending on what you need for the shoot.',
  ],
  [
    'What is the difference between fashion editorial and lookbook photography?',
    'A lookbook helps customers see how your clothes fit, look and can be styled. An editorial gives us more room to experiment with lighting, locations, poses and storytelling. If you’re launching a collection, you might want a combination of both: clear photographs of each outfit and more creative images for your campaign.',
  ],
  [
    'Can you help develop a creative concept for my fashion campaign?',
    'Yes. You can come to me with a finished collection, a rough idea or even a few saved Instagram photographs. I’ll use those as a starting point to develop the moodboard, suggest locations and plan the shots. We’ll agree on the direction together before committing to any production costs.',
  ],
  [
    'Can you arrange models, stylists and makeup artists for a fashion shoot in Lagos?',
    'Yes. If you don’t already have a creative team, I can help you find models, stylists and makeup artists who suit your collection and budget. You’re also welcome to bring your own team. Any external fees will be discussed and agreed with you before I confirm bookings for the shoot.',
  ],
  [
    'Do you offer studio and outdoor fashion photography in Lagos?',
    'Yes. If we’re shooting a lookbook, a studio might make more sense because we can keep the lighting consistent across every outfit. For an editorial, we could explore outdoor locations that complement your collection. You can arrange your own location, or I can help find one within your production budget.',
  ],
  [
    'What do I need to prepare before booking a fashion photography shoot?',
    'Send me photographs of your collection, the number of outfits you want photographed, your preferred shoot date and an approximate budget. It also helps to know whether the images are for your website, social media, a lookbook or an advertising campaign.  ',
  ],
  [
    'How far in advance should I book a fashion photographer in Lagos?',
    'Ideally, get in touch one to two weeks before a straightforward fashion shoot. If we need to arrange models, styling, studio bookings or develop a campaign concept, allow three to six weeks. If you’re working towards a collection launch, tell me the launch date so we can plan the shoot accordingly.',
  ],
  [
    'How long does it take to receive the final fashion photographs?',
    'For a mini fashion shoot, I aim to deliver within five to seven working days. Half-day shoots take around seven working days, and full-day shoots take around ten. If you need the images sooner for a collection launch or publication deadline, let me know before booking so we can discuss availability.',
  ],
  [
    'Are you available for fashion photography assignments outside Lagos?',
    'Yes. Although I’m based in Lagos, I’m available for shoots across Nigeria and internationally. We can handle the initial brief, moodboard and production planning remotely before I travel. Share your proposed location and shoot dates, and I’ll put together a quote that accounts for any additional travel and accommodation costs.',
  ],
];



export default function FashionEditorialPage() {

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id':
          'https://www.muizthomas.com/photography/fashion-editorial#service',
        name: 'Fashion and Editorial Photography in Lagos',

hasOfferCatalog: {
  '@type': 'OfferCatalog',
  name: 'Fashion Photography Packages',
  itemListElement: [
    {
      '@type': 'Offer',
      name: 'Mini Fashion Shoot',
      price: '85000',
      priceCurrency: 'NGN',
      description:
        'Up to two hours of fashion photography with six retouched images.',
      url:
        'https://www.muizthomas.com/photography/fashion-editorial#services',
    },
    {
      '@type': 'Offer',
      name: 'Half-Day Shoot',
      price: '150000',
      priceCurrency: 'NGN',
      description:
        'Up to four hours of fashion photography with twelve retouched images.',
      url:
        'https://www.muizthomas.com/photography/fashion-editorial#services',
    },
    {
      '@type': 'Offer',
      name: 'Full-Day Shoot',
      price: '280000',
      priceCurrency: 'NGN',
      description:
        'Up to eight hours of fashion photography with twenty retouched images.',
      url:
        'https://www.muizthomas.com/photography/fashion-editorial#services',
    },
  ],
},

  
        serviceType: [
          'Fashion editorial photography',
          'Fashion lookbook photography',
          'Commercial fashion photography',
          'Editorial portrait photography',
        ],
        url:
          'https://www.muizthomas.com/photography/fashion-editorial',
        description:
          'Fashion photography for designers, clothing brands, publications and creative teams in Lagos, Nigeria.',
        provider: {
          '@type': 'Person',
          name: 'Muiz Thomas',
          jobTitle: 'Fashion Photographer',
          url: 'https://www.muizthomas.com',
        },
        areaServed: {
          '@type': 'City',
          name: 'Lagos',
          containedInPlace: {
            '@type': 'Country',
            name: 'Nigeria',
          },
        },
      },
      {
        '@type': 'FAQPage',
        '@id':
          'https://www.muizthomas.com/photography/fashion-editorial#faq',
        mainEntity: questions.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.muizthomas.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Photography',
            item:
              'https://www.muizthomas.com/freelance-photographer-in-lagos',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Fashion and Editorial Photography',
            item:
              'https://www.muizthomas.com/photography/fashion-editorial',
          },
        ],
      },
    ],
  };

  return (
   <main id="main" className="fe-page">

  <style>{styles}</style>

  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
    }}
  />

      {/* Hero */}

 <section
  className="hero fe-hero"
  aria-labelledby="fe-hero-title"
>

  <div className="fe-face">
    <Image
      src="/images/photography/mjighero.png"
      alt="Muiz Thomas, fashion and editorial photographer in Lagos"
      fill
      priority
      sizes="(max-width: 780px) 100vw, 62vw"
    />
  </div>

  <div className="fe-hero-intro">

    <p className="fe-label fe-name">
      Muiz Thomas
    </p>

    <h1 id="fe-hero-title">
      Fashion &amp;
      <br />
      Editorial Photographer
      <br />
      <em>in Lagos.</em>
    </h1>

    <p className="fe-hero-lead">
      I’m Muiz, a fashion and editorial photographer based
      in Lagos, Nigeria. I shoot designer lookbooks, fashion
      editorials and commercial campaigns for clothing brands,
      publications and creative teams.
    </p>

    <div className="fe-hero-actions">

      <a className="fe-hero-btn" href="#booking">
        Enquire about a shoot
        <span aria-hidden="true">↗</span>
      </a>

      <a className="fe-hero-btn fe-hero-btn-secondary" href="#services">
        View packages
        <span aria-hidden="true">↓</span>
      </a>

    </div>

    <p className="fe-label fe-location">
      Lagos, Nigeria · Available worldwide
    </p>

  </div>

</section>

      {/* Selected work */}

      <section id="work" className="fe-wrap fe-work">

  <div className="fe-section-heading">

    <p className="eyebrow">
      01 / Featured work
    </p>

    <h2
      id="fe-work-title"
      className="fe-section-title"
    >Fashion &amp; Editorial Photography Portfolio.</h2>

    <p
  className="fe-section-description"
  style={{ maxWidth: '900px', width: '100%' }}
>
  From studio portraits to fashion stories on the streets of Lagos, here’s a selection of my editorial work.
</p>

  </div>

  <MuizPortfolioViewer grid="muiz-fashion-grid" />
  <div className="muiz-fashion-grid">
<div className="mf-row mf-r0">
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/editorial1.png" aria-label="Open Fashion editorial photograph 1 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/editorial1.png" alt="Fashion editorial photograph 1 by Muiz Thomas" fill sizes="(max-width: 760px) 50vw, 30vw" /></a>
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/editorial2.png" aria-label="Open Fashion editorial photograph 2 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/editorial2.png" alt="Fashion editorial photograph 2 by Muiz Thomas" fill sizes="(max-width: 760px) 50vw, 30vw" /></a>
<a className="mf-frame mf-danfo" href="/photography/fashion-editorial/danfo"><Image src="/images/photography/fashion-editorial/double-take.webp" style={{ objectPosition: "50% 18%" }} alt="Model reflected in the yellow paint of a Lagos bus" fill sizes="(max-width: 760px) 100vw, 54vw" /><span>View series ↗</span></a>
</div>
<div className="mf-row mf-r1">
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/editorial3.png" aria-label="Open Fashion editorial photograph 3 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/editorial3.png" alt="Fashion editorial photograph 3 by Muiz Thomas" fill sizes="(max-width: 760px) 100vw, 50vw" /></a>
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/editorial4.png" aria-label="Open Fashion editorial photograph 4 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/editorial4.png" alt="Fashion editorial photograph 4 by Muiz Thomas" fill sizes="(max-width: 760px) 50vw, 30vw" /></a>
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/5.png" aria-label="Open Fashion editorial photograph 5 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/5.png" alt="Fashion editorial photograph 5 by Muiz Thomas" fill sizes="(max-width: 760px) 50vw, 30vw" /></a>
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/6.png" aria-label="Open Fashion editorial photograph 6 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/6.png" alt="Fashion editorial photograph 6 by Muiz Thomas" fill sizes="(max-width: 760px) 50vw, 30vw" /></a>
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/7.png" aria-label="Open Fashion editorial photograph 7 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/7.png" alt="Fashion editorial photograph 7 by Muiz Thomas" fill sizes="(max-width: 760px) 50vw, 30vw" /></a>
</div>
<div className="mf-row mf-r2">
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/8.png" aria-label="Open Fashion editorial photograph 8 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/8.png" alt="Fashion editorial photograph 8 by Muiz Thomas" fill sizes="(max-width: 760px) 50vw, 30vw" /></a>
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/9.png" aria-label="Open Fashion editorial photograph 9 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/9.png" alt="Fashion editorial photograph 9 by Muiz Thomas" fill sizes="(max-width: 760px) 50vw, 30vw" /></a>
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/10.png" aria-label="Open Fashion editorial photograph 10 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/10.png" alt="Fashion editorial photograph 10 by Muiz Thomas" fill sizes="(max-width: 760px) 50vw, 30vw" /></a>
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/11.png" aria-label="Open Fashion editorial photograph 11 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/11.png" alt="Fashion editorial photograph 11 by Muiz Thomas" fill sizes="(max-width: 760px) 50vw, 30vw" /></a>
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/12.png" aria-label="Open Fashion editorial photograph 12 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/12.png" alt="Fashion editorial photograph 12 by Muiz Thomas" fill sizes="(max-width: 760px) 100vw, 50vw" /></a>
</div>
<div className="mf-row mf-r3">
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/13.png" aria-label="Open Fashion editorial photograph 13 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/13.png" alt="Fashion editorial photograph 13 by Muiz Thomas" fill sizes="(max-width: 760px) 100vw, 50vw" /></a>
<a className="mf-frame" href="/images/photography/fashion-editorial/canva-portfolio/14.png" aria-label="Open Fashion editorial photograph 14 by Muiz Thomas"><Image src="/images/photography/fashion-editorial/canva-portfolio/14.png" alt="Fashion editorial photograph 14 by Muiz Thomas" fill sizes="(max-width: 760px) 100vw, 50vw" /></a>
</div>
</div>


<style>{"\n.muiz-fashion-grid{display:grid;gap:7px;margin-top:32px}\n.muiz-fashion-grid .mf-row{display:grid;gap:7px;grid-template-columns:repeat(4,minmax(0,1fr))}\n.muiz-fashion-grid .mf-r0{grid-template-columns: .8fr .8fr 1fr}\n.muiz-fashion-grid .mf-frame{display:block;position:relative;overflow:hidden;aspect-ratio:4/5;min-width:0;background:#171717}\n.muiz-fashion-grid .mf-danfo{aspect-ratio:1}\n.muiz-fashion-grid .mf-frame img{object-fit:cover;transition:transform .4s ease}\n.muiz-fashion-grid .mf-frame:focus-visible{outline:2px solid white;outline-offset:2px}\n.muiz-fashion-grid .mf-danfo span{position:absolute;inset:auto 0 0;padding:36px 16px 14px;color:white;background:linear-gradient(transparent,#000a);font-size:16px}\n@media(min-width:761px){\n.muiz-fashion-grid .mf-r1>a:first-child{grid-column:1/3;grid-row:1/3}\n.muiz-fashion-grid .mf-r2>a:last-child{grid-column:3/5;grid-row:1/3}\n.muiz-fashion-grid .mf-r3{grid-template-columns:1fr 1fr}\n.muiz-fashion-grid .mf-r1>a:first-child,.muiz-fashion-grid .mf-r2>a:last-child{aspect-ratio:auto}\n}\n@media(hover:hover) and (prefers-reduced-motion:no-preference){.muiz-fashion-grid .mf-frame:hover img{transform:scale(1.025)}}\n@media(max-width:760px){.muiz-fashion-grid,.muiz-fashion-grid .mf-row{gap:4px}.muiz-fashion-grid .mf-row{grid-template-columns:repeat(2,minmax(0,1fr))}.muiz-fashion-grid .mf-danfo,.muiz-fashion-grid .mf-r1>a:first-child,.muiz-fashion-grid .mf-r2>a:last-child{grid-column:1/-1}}\n"}</style>
</section>

      {/* Photography services */}


<section
  id="services"
  className="fe-wrap fe-investment"
  aria-labelledby="fe-investment-title"
>

  <div className="fe-investment-heading">

    <p className="eyebrow">
      02 / Photography investment
    </p>

    <h2 id="fe-investment-title">
      Fashion photography packages.
    </h2>

    <p className="fe-investment-description">
      Choose a package based on the size of your collection,
      shoot duration and creative requirements. Each package
      includes photography, professional retouching and
      high-resolution digital delivery.
    </p>

  </div>

  <div className="fe-packages-grid">

    {packages.map((item) => (

      <article
        key={item.number}
        className={`fe-package ${
          item.featured ? 'fe-package-featured' : ''
        }`}
      >

        {/* Package category */}

        <div className="fe-package-top">

          <p className="fe-package-label">
            {item.number} / {item.category}
          </p>

          <span
            className="fe-package-arrow"
            aria-hidden="true"
          >
            ↗
          </span>

        </div>

        {/* Package name and pricing */}

        <div className="fe-package-heading">

          <h3>{item.title}</h3>

          <p className="fe-package-price">
            {item.price}
          </p>

          <p className="fe-package-duration">
            {item.duration}
          </p>

        </div>

        {/* Package inclusions */}

        <div className="fe-package-inclusions">

          <p className="fe-package-included-label">
            What's included
          </p>

          <ul className="fe-package-features">

            {item.features.map((feature) => (

              <li key={feature}>

                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12L10 17L19 7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span>{feature}</span>

              </li>

            ))}

          </ul>

        </div>

        <p className="fe-package-disclaimer">
  Studio rental, model fees, makeup and styling
  are not included.
</p>

{/* Booking CTA */}

        <a
          href="#booking"
          className="fe-package-button"
          aria-label={`Enquire about the ${item.title}`}
        >
          Book a shoot
          <span aria-hidden="true">↗</span>
        </a>

      </article>

    ))}

  </div>

  {/* Additional production costs */}

  <div className="fe-investment-note">

    <div className="fe-investment-note-copy">

      <h3>Additional production costs</h3>

      <p>
     Studio rental, talent fees, makeup, styling, props and
  travel are quoted separately and agreed before production.
  Additional retouched images are available on request.
   
   
      </p>

    </div>

    <a href="#booking" className="fe-custom-quote">
      Request a custom quote
      <span aria-hidden="true">↗</span>
    </a>

  </div>

</section>



      {/* Photography process */}

<section
  id="process"
  className="fe-wrap fe-process"
  aria-labelledby="fe-process-title"
>

  {/* Heading and testimonial */}

  <div className="fe-process-header">

    <div className="fe-process-heading">

      <p className="eyebrow">
        03 / My process
      </p>

      <h2 id="fe-process-title">
        How we'll
        <br />
        work together.
      </h2>

    </div>

    <figure className="fe-process-testimonial">

      <span
        className="fe-process-quote-mark"
        aria-hidden="true"
      >
        “
      </span>

      <blockquote>
        What I appreciated about working with Muiz was how
        efficient everything was. He came prepared, knew
        exactly what shots we needed and kept things moving
        throughout the session.
      </blockquote>

      <figcaption className="fe-process-author">

        <div className="fe-process-avatar">

          <Image
            src="/images/photography/mydeajoje.png"
            alt="Myde Ajoje"
            fill
            sizes="56px"
          />

        </div>

        <div className="fe-process-author-details">

          <p className="fe-process-author-name">
            Myde Ajoje
          </p>

        </div>

      </figcaption>

    </figure>

  </div>

  {/* Photography process */}

  <ol className="fe-process-grid">

    {process.map((step, index) => (

      <li
        key={step.number}
        className={`fe-process-step fe-process-step-${index + 1}`}
      >

        <div className="fe-process-visual">

          <div className="fe-process-image">

            <Image
              src={step.image}
              alt={step.alt}
              fill
              sizes="(max-width: 580px) 90vw, (max-width: 1000px) 45vw, 25vw"
            />

          </div>

        </div>

        <div className="fe-process-step-number">

          <span className="eyebrow">
            {step.number}
          </span>

          <span
            className="fe-process-step-line"
            aria-hidden="true"
          />

        </div>

        <h3>{step.title}</h3>

        <p className="fe-process-description">
          {step.description}
        </p>

      </li>

    ))}

  </ol>

</section>

{/* Frequently asked questions */}

<section
  id="faq"
  className="fe-wrap fe-faq-section"
  aria-labelledby="fe-faq-title"
>

  <div className="fe-faq-heading">

    <p className="eyebrow">
      04 / Frequently asked questions
    </p>

    <h2
      id="fe-faq-title"
      className="fe-section-title"
    >
      Before you book.
    </h2>

    <p className="fe-section-description">
      Everything you need to know about commissioning
      a fashion or editorial photography shoot in Lagos.
    </p>

  </div>

  <div className="fe-faq">

    {questions.map(([question, answer, label, href]) => (

      <details
        key={question}
        name="fe-fashion-faq"
      >

        <summary>
          {question}
        </summary>

        <p>{answer}</p>

        {label && href && (
          <a href={href}>
            {label} {href.startsWith('#') ? '↓' : '↗'}
          </a>
        )}

      </details>

    ))}

  </div>

</section>

<Enquiry service="Fashion & Editorial Photography" />

    </main>
  );
}

const styles = `

/* ========================================
   Fashion editorial — page layout
======================================== */

.fe-page{
  --fe-paper:#f2eee3;
  --fe-muted:#c4c2bc;
  --fe-line:rgba(242,238,227,.2);
  --fe-gutter:var(
    --hero-gutter,
    max(4.3%,calc((100% - 1460px)/2))
  );

  display:block;
  width:100%;
  max-width:none;
  margin:0;
  padding:0;
  background:#101010;
  color:var(--fe-paper);
}

.fe-page *{
  box-sizing:border-box;
}

.fe-page [id]{
  scroll-margin-top:110px;
}

.fe-page .fe-wrap{
  width:100%;
  max-width:none;
  margin:0;
  padding-inline:var(--fe-gutter);
}

/* ========================================
   Hero
======================================== */

.fe-page .fe-intro{
  display:flex;
  flex-direction:column;
  align-items:center;
  text-align:center;
  padding:
    clamp(155px,12vw,240px)
    var(--fe-gutter)
    clamp(55px,5vw,90px);
}

.fe-page .fe-back{
  display:inline-block;
  margin-bottom:25px;
  padding-bottom:5px;
  border-bottom:1px solid var(--fe-line);
  font-size:12px;
  text-decoration:none;
  color:var(--fe-muted);
}

 .fe-page .fe-intro h1{
  margin:25px 0 24px;
  max-width:1350px;
  font-family:'Cormorant Garamond',Georgia,serif;
  font-size:clamp(48px,5.2vw,100px);
  font-weight:400;
  line-height:1.02;
  letter-spacing:-.045em;
}

.fe-page .fe-description{
  max-width:720px;
  margin:0;
  color:var(--fe-muted);
  font-size:clamp(14px,1.05vw,17px);
  line-height:1.75;
  text-wrap:pretty;
}

.fe-page .fe-button{
  display:inline-flex;
  align-items:center;
  justify-content:space-between;
  gap:25px;
  min-height:50px;
  padding:14px 22px;
  margin-top:26px;
  background:var(--fe-paper);
  color:#101010;
  border:1px solid var(--fe-paper);
  font-size:13px;
  text-decoration:none;
}

.fe-page .fe-button:hover{
  background:transparent;
  color:var(--fe-paper);
}

/* ========================================
   Selected work — modelling portfolio
======================================== */

.fe-page .fe-work{
  padding-top:clamp(55px,6vw,110px);
  padding-bottom:clamp(65px,7vw,130px);
}

.fe-page .fe-section-heading{
  margin-bottom:25px;
}

.fe-page .fe-section-heading h2{
  margin:0;
}

.fe-page .fe-project-grid{
  display:grid;
  grid-template-columns:repeat(6,minmax(0,1fr));
  gap:16px;
  margin:0;
}

.fe-page .fe-project-grid .work-card{
  position:relative;
  display:block;
  grid-column:span 2;
  width:100%;
  aspect-ratio:4/5;
  min-height:0;
  overflow:hidden;
}

.fe-page .fe-project-grid .work-card.feature{
  grid-column:span 3;
}

/* A full-width featured project
   while only one series is available */

.fe-page .fe-project-grid .work-card:only-child{
  grid-column:1/-1;
  aspect-ratio:16/8;
}

.fe-page .fe-project-grid .work-card img{
  width:100%;
  height:100%;
  object-fit:cover;
  object-position:center;
  transition:transform .6s ease;
}

.fe-page .fe-project-grid .work-card:hover img{
  transform:scale(1.025);
}

.fe-page .fe-project-category{
  margin:0 0 8px;
  font-size:10px;
  font-weight:400;
  text-transform:uppercase;
  letter-spacing:.16em;
  color:#e3ded5;
}

.fe-page .fe-project-grid .card-caption{
  padding:clamp(18px,2vw,35px);
}

.fe-page .fe-project-grid .card-caption h3{
  margin:0 0 5px;
  font-family:Inter,Arial,sans-serif;
  font-size:clamp(20px,2vw,34px);
  font-weight:400;
  text-transform:uppercase;
}

/* ========================================
   Services
======================================== */

.fe-page .fe-services{
  border-top:1px solid var(--fe-line);
  padding-top:clamp(60px,6vw,115px);
  padding-bottom:clamp(65px,7vw,130px);
}

.fe-page .fe-services h2{
  margin:20px 0 35px;
  font-family:'Cormorant Garamond',Georgia,serif;
  font-size:clamp(42px,4.4vw,85px);
  font-weight:400;
  line-height:1.02;
  letter-spacing:-.04em;
}

.fe-page .fe-services-grid{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:25px;
}

.fe-page .fe-service{
  border-top:1px solid var(--fe-line);
  padding-top:22px;
}

.fe-page .fe-service h3{
  margin:15px 0;
  font-family:'Cormorant Garamond',Georgia,serif;
  font-size:clamp(26px,2.3vw,42px);
  line-height:1.1;
  font-weight:400;
}

.fe-page .fe-service-description{
  margin:0;
  color:var(--fe-muted);
  font-size:14px;
  line-height:1.7;
}

/* ========================================
   Shared section typography
======================================== */

.fe-page .fe-section-title{
  margin:20px 0 18px;
  font-family:'Cormorant Garamond',Georgia,serif;
  font-size:clamp(42px,4.4vw,85px);
  font-weight:400;
  line-height:1.02;
  letter-spacing:-.045em;
}

.fe-page .fe-section-description{
  max-width:700px;
  margin:0;
  color:var(--fe-muted);
  font-size:clamp(14px,1vw,17px);
  line-height:1.75;
}

.fe-page .fe-section-heading{
  margin-bottom:35px;
}

.fe-page .fe-section-heading .fe-section-title{
  margin:20px 0 18px;
}

.fe-page .fe-services-grid{
  margin-top:40px;
}


/* =========================================
   Fashion photography — editorial process
========================================= */

.fe-page .fe-process{
  position:relative;
  overflow:hidden;
  background:#101010;
  color:var(--fe-paper);
  border-top:1px solid var(--fe-line);
  padding-top:clamp(85px,8vw,160px);
  padding-bottom:clamp(85px,8vw,160px);
}


/* =========================================
   Heading and testimonial
========================================= */

.fe-page .fe-process-header{
  display:grid;
  grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);
  align-items:center;
  gap:clamp(32px,4vw,75px);
}

.fe-page .fe-process-heading{
  min-width:0;
}

.fe-page .fe-process-heading .eyebrow{
  margin:0;
  font-size:11px;
  letter-spacing:.22em;
}

.fe-page .fe-process-heading h2{
  margin:24px 0 0;
  font-family:'Cormorant Garamond',Georgia,serif;
  font-size:clamp(60px,5.8vw,118px);
  font-weight:400;
  letter-spacing:-.05em;
  line-height:.96;
  color:var(--fe-paper);
}


/* =========================================
   Testimonial
========================================= */

.fe-page .fe-process-testimonial{
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:flex-start;

  min-width:0;
  margin:0;
  padding:8px 0 8px clamp(20px,2.5vw,40px);

  border-left:1px solid rgba(242,238,227,.25);
}

.fe-page .fe-process-quote-mark{
  display:block;
  height:42px;

  font-family:'Cormorant Garamond',Georgia,serif;
  font-size:82px;
  font-weight:400;
  line-height:1;

  color:#b2a48e;
}

.fe-page .fe-process-testimonial blockquote{
  width:100%;
  max-width:none;
  margin:0;
  padding:0;
  border:0;

  font-family:'Cormorant Garamond',Georgia,serif;
  font-size:clamp(21px,1.65vw,30px);
  font-style:italic;
  font-weight:400;
  line-height:1.45;
  letter-spacing:-.01em;

  color:var(--fe-paper);
}


/* =========================================
   Testimonial author
========================================= */

.fe-page .fe-process-author{
  display:flex;
  align-items:center;
  gap:15px;
  margin-top:25px;
}

.fe-page .fe-process-avatar{
  position:relative;
  flex-shrink:0;
  width:52px;
  height:52px;

  overflow:hidden;
  border-radius:50%;
  background:#252525;
  border:1px solid rgba(242,238,227,.25);
}

.fe-page .fe-process-avatar img{
  object-fit:cover;
  object-position:center;
}

.fe-page .fe-process-author-details{
  display:flex;
  flex-direction:column;
  justify-content:center;
  gap:4px;
}

.fe-page .fe-process-author-name{
  margin:0;

  font-family:Inter,Arial,sans-serif;
  font-size:11px;
  font-weight:500;
  letter-spacing:.17em;
  text-transform:uppercase;

  color:var(--fe-paper);
}


/* =========================================
   Main process grid
========================================= */

.fe-page .fe-process-grid{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  align-items:start;
  gap:clamp(16px,2vw,36px);

  margin:clamp(60px,6vw,120px) 0 0;
  padding:0;

  list-style:none;
}

.fe-page .fe-process-step{
  min-width:0;
  margin:0;
  padding:0;
  border:0;
  list-style:none;
}


/* =========================================
   Staggered editorial imagery
========================================= */

.fe-page .fe-process-visual{
  display:flex;
  align-items:flex-end;
  width:100%;
  height:clamp(280px,27vw,490px);
}

.fe-page .fe-process-image{
  position:relative;
  width:100%;
  overflow:hidden;
  background:#24211e;
}

.fe-page .fe-process-step-1 .fe-process-image{
  height:72%;
}

.fe-page .fe-process-step-2 .fe-process-image{
  height:88%;
}

.fe-page .fe-process-step-3 .fe-process-image{
  height:100%;
}

.fe-page .fe-process-step-4 .fe-process-image{
  height:82%;
}

.fe-page .fe-process-image img{
  object-fit:cover;
  object-position:center;
}

.fe-page .fe-process-image::after{
  content:'';
  position:absolute;
  inset:0;
  pointer-events:none;

  background:linear-gradient(
    180deg,
    transparent 65%,
    rgba(0,0,0,.12) 100%
  );
}


/* =========================================
   Step numbers and horizontal lines
========================================= */

.fe-page .fe-process-step-number{
  display:flex;
  align-items:center;
  gap:18px;
  margin-top:26px;
}

.fe-page .fe-process-step-number .eyebrow{
  flex-shrink:0;
  margin:0;
  font-size:11px;
  letter-spacing:.15em;
  color:var(--fe-paper);
}

.fe-page .fe-process-step-line{
  display:block;
  flex:1;
  height:1px;
  background:rgba(242,238,227,.3);
}


/* =========================================
   Process step titles and descriptions
========================================= */

.fe-page .fe-process-step h3{
  margin:23px 0 0;

  font-family:'Cormorant Garamond',Georgia,serif;
  font-size:clamp(30px,2.65vw,52px);
  font-weight:400;
  letter-spacing:-.035em;
  line-height:1.08;

  color:var(--fe-paper);
  text-wrap:initial;
}

.fe-page .fe-process-description{
  max-width:35ch;
  margin:16px 0 0;
  padding-right:6px;

  font-family:Inter,Arial,sans-serif;
  font-size:clamp(14px,1vw,17px);
  line-height:1.7;

  color:#c4c2bc;
}


/* =========================================
   Subtle image interaction
========================================= */

@media(prefers-reduced-motion:no-preference){

  .fe-page .fe-process-image img{
    transition:transform .7s cubic-bezier(.2,.65,.3,1);
  }

  .fe-page .fe-process-step:hover img{
    transform:scale(1.035);
  }

}


/* ========================================
   Frequently asked questions
======================================== */

.fe-page .fe-faq-section{
  display:grid;
  grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);
  align-items:start;
  gap:clamp(40px,6vw,100px);
  border-top:1px solid var(--fe-line);
  padding-block:clamp(70px,7vw,140px);
}

.fe-page .fe-faq-heading{
  min-width:0;
}

.fe-page .fe-faq-heading .fe-section-description{
  max-width:400px;
}

.fe-page .fe-faq{
  min-width:0;
}

.fe-page .fe-faq details{
  border-bottom:1px solid var(--fe-line);
}

.fe-page .fe-faq summary{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:25px;
  padding:23px 0;
  font-size:clamp(15px,1.05vw,18px);
  font-weight:400;
  line-height:1.55;
  cursor:pointer;
  list-style:none;
}

.fe-page .fe-faq summary::-webkit-details-marker{
  display:none;
}

.fe-page .fe-faq summary::after{
  content:'+';
  flex-shrink:0;
  font:300 25px/1 Arial,sans-serif;
}

.fe-page .fe-faq details[open] summary::after{
  content:'−';
}

.fe-page .fe-faq details p{
  max-width:70ch;
  margin:0;
  color:var(--fe-muted);
  font-size:clamp(14px,1vw,17px);
  line-height:1.8;
}

.fe-page .fe-faq details[open] p:last-child{
  padding-bottom:24px;
}

.fe-page .fe-faq a{
  display:inline-block;
  margin:14px 0 24px;
  padding-bottom:4px;
  border-bottom:1px solid currentColor;
  font-size:13px;
  color:var(--fe-paper);
  text-decoration:none;
}

.fe-page .fe-faq summary:focus-visible{
  outline:1px solid #c29b62;
  outline-offset:5px;
}

.fe-page .fe-faq a:hover{
  color:#ebc591;
}


/* ========================================
   Responsive process and FAQ
======================================== */

@media(max-width:1000px){

  .fe-page .fe-process-grid{
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:35px 25px;
  }

  .fe-page .fe-faq-section{
    grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);
    gap:35px;
  }

}

@media(max-width:780px){

  .fe-page .fe-faq-section{
    grid-template-columns:1fr;
    gap:30px;
  }

  .fe-page .fe-section-title{
    font-size:clamp(39px,9vw,58px);
  }

  .fe-page .fe-faq summary{
    padding:20px 0;
  }

}

@media(max-width:520px){

  .fe-page .fe-process-grid{
    grid-template-columns:1fr;
    gap:28px;
  }

}


/* ========================================
   Enquiry alignment
======================================== */

.fe-page #booking{
  width:100%;
  max-width:none;
  border-top:1px solid var(--fe-line);
}

.fe-page #booking .shell{
  width:100%;
  max-width:none;
  margin-inline:auto;
  padding-inline:var(--fe-gutter);
}

/* ========================================
   Tablet
======================================== */

@media(max-width:1000px){

  .fe-page .fe-services-grid{
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:35px 25px;
  }

}

/* ========================================
   Mobile
======================================== */

@media(max-width:700px){

  .fe-page .fe-intro{
    padding-top:130px;
    padding-bottom:45px;
  }

  .fe-page .fe-intro h1{
    font-size:clamp(43px,10vw,68px);
  }

  .fe-page .fe-intro h1 br{
    display:none;
  }

  .fe-page .fe-project-grid{
    grid-template-columns:1fr;
    gap:16px;
  }

  .fe-page .fe-project-grid .work-card,
  .fe-page .fe-project-grid .work-card.feature,
  .fe-page .fe-project-grid .work-card:only-child{
    grid-column:1/-1;
    aspect-ratio:4/5;
  }

  .fe-page .fe-services-grid{
    grid-template-columns:1fr;
    gap:28px;
  }

  .fe-page #booking .booking-grid{
    grid-template-columns:1fr;
  }

}

@media(prefers-reduced-motion:reduce){

  .fe-page .fe-project-grid .work-card img{
    transition:none;
  }

}

/* =========================================
   Fashion photography — portrait hero
========================================= */

body:has(.fe-page) .fe-page .hero.fe-hero{
  position:relative;
  display:flex;
  align-items:center;
  isolation:isolate;
  width:100%;
  max-width:none;
  height:auto;
  max-height:none;
  min-height:clamp(720px,87svh,1100px);
  aspect-ratio:auto;
  margin:0;
  padding:0;
  overflow:hidden;
  background:#101010;
}

/* Portrait image */

.fe-page .fe-face{
  position:absolute;
  inset:0 0 0 auto;
  width:62%;
  height:100%;
  z-index:-1;
  overflow:hidden;
  background:#101010;
}

.fe-page .fe-face img{
  width:100%;
  height:100%;
  object-fit:cover;
  object-position:50% 15%;
}

/* Blend the portrait into the page */

.fe-page .fe-face::after{
  content:'';
  position:absolute;
  inset:0;
  pointer-events:none;

  background:
    linear-gradient(
      90deg,
      #101010 0%,
      rgba(16,16,16,.98) 4%,
      rgba(16,16,16,.85) 12%,
      rgba(16,16,16,.55) 23%,
      rgba(16,16,16,.18) 35%,
      transparent 49%
    ),

    linear-gradient(
      0deg,
      #101010 0%,
      rgba(16,16,16,.90) 5%,
      rgba(16,16,16,.48) 14%,
      transparent 31%
    ),

    linear-gradient(
      180deg,
      rgba(10,10,10,.42) 0%,
      rgba(10,10,10,.15) 12%,
      transparent 25%
    );
}

/* Hero content */

.fe-page .fe-hero-intro{
  position:relative;
  z-index:2;
  width:100%;
  max-width:none;
  margin:0;

  padding-top:calc(var(--nav-height,100px) + 65px);
  padding-bottom:80px;
  padding-inline:var(--fe-gutter);
}

/* Eyebrow */

.fe-page .fe-label{
  margin:0;
  font:500 clamp(10px,.68vw,13px)/1.6 Inter,Arial,sans-serif;
  text-transform:uppercase;
  letter-spacing:.2em;
}

.fe-page .fe-name{
  display:flex;
  align-items:center;
  gap:18px;
}

.fe-page .fe-name::before{
  content:'';
  height:1px;
  width:44px;
  background:#ffffff69;
}

/* Main headline */

.fe-page .fe-hero h1{
  max-width:65%;
  margin:25px 0;
  font-family:'Cormorant Garamond',Georgia,serif;
  font-size:clamp(58px,4.9vw,100px);
  font-weight:400;
  line-height:.94;
  letter-spacing:-.055em;
  color:var(--fe-paper);
  text-shadow:none;
}

.fe-page .fe-hero h1 em{
  font-family:inherit;
  font-style:italic;
  font-weight:400;
}

/* Supporting copy */

.fe-page .fe-hero-lead{
  max-width:min(42%,490px);
  margin:0;
  font-size:clamp(15px,1vw,18px);
  font-weight:400;
  line-height:1.65;
  color:#d7d5cf;
  text-wrap:pretty;
}

/* Hero CTA */


/* =========================================
   View packages — secondary hero button
========================================= */

.fe-page .fe-hero-actions{
  display:flex;
  align-items:center;
  flex-wrap:wrap;
  gap:14px;
}

.fe-page .fe-hero-btn.fe-hero-btn-secondary{
  background:transparent;
  color:#f2efe6;
  border:1px solid rgba(242,239,230,.45);
  box-sizing:border-box;
  transition:
    background .3s ease,
    color .3s ease,
    border-color .3s ease;
}

.fe-page .fe-hero-btn.fe-hero-btn-secondary:hover{
  background:#f2efe6;
  color:#101010;
  border-color:#f2efe6;
}

.fe-page .fe-hero-btn-secondary span{
  display:inline-block;
  transition:transform .3s ease;
}

.fe-page .fe-hero-btn-secondary:hover span{
  transform:translateY(3px);
}

/* Smooth scrolling */

@media (prefers-reduced-motion:no-preference){
  html{
    scroll-behavior:smooth;
  }
}

.fe-page #services{
  scroll-margin-top:100px;
}

/* Mobile */

@media(max-width:640px){

  .fe-page .fe-hero-actions{
    flex-wrap:wrap;
    gap:12px;
  }

  .fe-page .fe-hero-actions .fe-hero-btn{
    width:100%;
    justify-content:space-between;
    box-sizing:border-box;
  }

  .fe-page #services{
    scroll-margin-top:85px;
  }

}


.fe-page .fe-hero-actions{
  display:flex;
  flex-wrap:wrap;
  gap:13px;
  margin-top:32px;
}

.fe-page .fe-hero-btn{
  display:inline-flex;
  align-items:center;
  justify-content:space-between;
  gap:24px;
  min-height:52px;
  padding:14px 22px;
  background:var(--fe-paper);
  border:1px solid var(--fe-paper);
  color:#101010;
  font:400 clamp(13px,.86vw,16px)/1.4 Inter,Arial,sans-serif;
  text-decoration:none;
}

.fe-page .fe-hero-btn span{
  font-size:18px;
}

.fe-page .fe-hero-btn:hover{
  background:#d8c7ad;
  border-color:#d8c7ad;
  color:#101010;
}

/* Location */

.fe-page .fe-location{
  margin-top:28px;
  color:var(--fe-muted);
  font-size:10px;
}

/* =========================================
   Tablet
========================================= */

@media(min-width:781px) and (max-width:1100px){

  .fe-page .fe-hero h1{
    font-size:5.8vw;
  }

  .fe-page .fe-face{
    width:60%;
  }

  .fe-page .fe-hero-lead{
    max-width:46%;
  }

}

/* =========================================
   Mobile
========================================= */

@media(max-width:780px){

  body:has(.fe-page) .fe-page .hero.fe-hero{
    display:block;
    min-height:0;
    height:auto;
    max-height:none;
    aspect-ratio:auto;
  }

  .fe-page .fe-face{
    position:relative;
    width:100%;
    height:clamp(390px,115vw,720px);
    margin:0;
  }

  .fe-page .fe-face img{
    object-position:50% top;
  }

  .fe-page .fe-face::after{
    background:
      linear-gradient(
        180deg,
        rgba(16,16,16,.55) 0%,
        transparent 25%,
        transparent 55%,
        rgba(16,16,16,.65) 82%,
        #101010 100%
      );
  }

  .fe-page .fe-hero-intro{
    position:relative;
    width:100%;
    margin-top:-17vw;
    padding:0 var(--fe-gutter) 45px;
  }

  .fe-page .fe-hero h1{
    max-width:100%;
    font-size:clamp(42px,9.5vw,74px);
    margin:21px 0;
    line-height:.98;
  }

  .fe-page .fe-hero-lead{
    max-width:54ch;
  }

  .fe-page .fe-hero-actions{
    margin-top:25px;
  }

  .fe-page .fe-location{
    margin-top:25px;
    font-size:9px;
    letter-spacing:.14em;
  }

}

/* =========================================
   Fashion photography — investment packages
========================================= */

.fe-page .fe-investment{
  --package-paper:#f2eee3;
  --package-dark:#101010;
  --package-line:rgba(242,238,227,.22);
  --package-accent:#b2a48e;

  border-top:1px solid var(--package-line);
  padding-top:clamp(75px,7vw,140px);
  padding-bottom:clamp(75px,7vw,140px);
}


/* =========================================
   Section heading
========================================= */

.fe-page .fe-investment-heading{
  margin-bottom:clamp(35px,4vw,70px);
}

.fe-page .fe-investment-heading h2{
  margin:20px 0;

  font-family:'Cormorant Garamond',Georgia,serif;
  font-size:clamp(44px,4.4vw,85px);
  font-weight:400;
  line-height:1.02;
  letter-spacing:-.045em;

  color:var(--package-paper);
}

.fe-page .fe-investment-description{
  max-width:680px;
  margin:0;

  font-size:clamp(14px,1.05vw,17px);
  line-height:1.75;
  color:#c4c2bc;
}


/* =========================================
   Pricing grid
========================================= */

.fe-page .fe-packages-grid{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  align-items:stretch;
  gap:18px;
}


/* =========================================
   Individual package
========================================= */

.fe-page .fe-package{
  --card-text:#f2eee3;
  --card-muted:#bdb9b1;
  --card-border:rgba(242,238,227,.22);
  --card-accent:#b2a48e;

  position:relative;
  display:flex;
  flex-direction:column;
  min-width:0;

  padding:clamp(25px,2.7vw,48px);

  background:#101010;
  border:1px solid var(--card-border);
  color:var(--card-text);

  transition:
    border-color .25s ease,
    background .25s ease;
}

.fe-page .fe-package:hover{
  border-color:#b2a48e;
}


/* =========================================
   Featured cream package
========================================= */

.fe-page .fe-package-featured{
  --card-text:#1b1613;
  --card-muted:#645e53;
  --card-border:rgba(27,22,19,.22);
  --card-accent:#645e53;

  background:var(--package-paper);
  border-color:var(--package-paper);
  color:var(--card-text);
}

.fe-page .fe-package-featured:hover{
  border-color:var(--package-paper);
}


/* =========================================
   Category and decorative arrow
========================================= */

.fe-page .fe-package-top{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:15px;
}

.fe-page .fe-package-label{
  margin:0;

  font-family:Inter,Arial,sans-serif;
  font-size:10px;
  font-weight:500;
  letter-spacing:.17em;
  line-height:1.6;
  text-transform:uppercase;

  color:var(--card-muted);
}

.fe-page .fe-package-arrow{
  font-size:21px;
  font-weight:300;
  line-height:1;

  color:var(--card-muted);
}


/* =========================================
   Package title and price
========================================= */

.fe-page .fe-package-heading{
  padding-top:35px;
  padding-bottom:30px;
  border-bottom:1px solid var(--card-border);
}

.fe-page .fe-package-heading h3{
  margin:0 0 24px;

  font-family:'Cormorant Garamond',Georgia,serif;
  font-size:clamp(28px,2.4vw,45px);
  font-weight:400;
  letter-spacing:-.035em;
  line-height:1.1;

  color:var(--card-text);
}

.fe-page .fe-package-price{
  margin:0;

  font-family:'Cormorant Garamond',Georgia,serif;
  font-size:clamp(46px,4vw,76px);
  font-weight:400;
  font-variant-numeric:lining-nums tabular-nums;
  line-height:1;
  letter-spacing:-.045em;
  white-space:nowrap;

  color:var(--card-text);
}

.fe-page .fe-package-duration{
  margin:14px 0 0;

  font-family:Inter,Arial,sans-serif;
  font-size:13px;
  font-weight:400;

  color:var(--card-muted);
}


/* =========================================
   Package inclusions
========================================= */

.fe-page .fe-package-inclusions{
  padding-top:28px;
  padding-bottom:35px;
  flex:1;
}

.fe-page .fe-package-included-label{
  margin:0 0 24px;

  font-family:Inter,Arial,sans-serif;
  font-size:10px;
  font-weight:500;
  text-transform:uppercase;
  letter-spacing:.15em;

  color:var(--card-muted);
}

.fe-page .fe-package-features{
  display:flex;
  flex-direction:column;
  gap:17px;

  margin:0;
  padding:0;
  list-style:none;
}

.fe-page .fe-package-features li{
  display:flex;
  align-items:flex-start;
  gap:12px;

  margin:0;
  padding:0;

  font-family:Inter,Arial,sans-serif;
  font-size:clamp(13px,.95vw,16px);
  font-weight:400;
  line-height:1.55;

  color:var(--card-text);
}

.fe-page .fe-package-features svg{
  flex-shrink:0;
  margin-top:3px;
  color:var(--card-accent);
}


/* =========================================
   Package exclusions
========================================= */

.fe-page .fe-package-disclaimer{
  margin:0 0 22px;
  padding-top:18px;
  border-top:1px solid var(--card-border);
  font-family:Inter,Arial,sans-serif;
  font-size:12px;
  font-weight:400;
  line-height:1.7;
  color:var(--card-muted);
}

/* =========================================
   Booking buttons
========================================= */

.fe-page .fe-package-button{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:15px;

  width:100%;
  min-height:54px;
  margin-top:auto;
  padding:15px 20px;

  border:1px solid var(--card-text);
  background:transparent;

  font-family:Inter,Arial,sans-serif;
  font-size:13px;
  font-weight:400;
  text-decoration:none;

  color:var(--card-text);

  transition:
    background .25s ease,
    color .25s ease,
    border-color .25s ease;
}

.fe-page .fe-package-button span{
  font-size:18px;
  line-height:1;
}

.fe-page .fe-package-button:hover{
  background:var(--package-paper);
  border-color:var(--package-paper);
  color:#101010;
}

.fe-page .fe-package-featured .fe-package-button{
  background:#101010;
  border-color:#101010;
  color:#f2eee3;
}

.fe-page .fe-package-featured .fe-package-button:hover{
  background:transparent;
  color:#101010;
}


/* =========================================
   Additional costs and custom quote
========================================= */

.fe-page .fe-investment-note{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:40px;

  margin-top:32px;
  padding-top:25px;

  border-top:1px solid var(--package-line);
}

.fe-page .fe-investment-note-copy{
  max-width:800px;
}

.fe-page .fe-investment-note h3{
  margin:0 0 10px;

  font-family:Inter,Arial,sans-serif;
  font-size:13px;
  font-weight:500;

  color:#f2eee3;
}

.fe-page .fe-investment-note p{
  margin:0;
  font-size:13px;
  line-height:1.75;
  color:#bdb9b1;
}

.fe-page .fe-custom-quote{
  display:inline-flex;
  align-items:center;
  justify-content:space-between;
  gap:20px;

  flex-shrink:0;
  padding-bottom:6px;

  border-bottom:1px solid #b2a48e;

  font-size:13px;
  text-decoration:none;
  color:#f2eee3;
}

.fe-page .fe-custom-quote:hover{
  color:#b2a48e;
}

.fe-page .fe-custom-quote span{
  font-size:18px;
}


/* =========================================
   Tablet
========================================= */

@media(min-width:781px) and (max-width:1100px){

  .fe-page .fe-packages-grid{
    gap:12px;
  }

  .fe-page .fe-package{
    padding:24px 20px;
  }

  .fe-page .fe-package-heading h3{
    font-size:30px;
  }

  .fe-page .fe-package-price{
    font-size:48px;
  }

  .fe-page .fe-package-features li{
    font-size:13px;
  }

}


/* =========================================
   Mobile
========================================= */

@media(max-width:780px){

  .fe-page .fe-investment{
    padding-block:60px;
  }

  .fe-page .fe-investment-heading h2{
    font-size:clamp(40px,9vw,60px);
  }

  .fe-page .fe-packages-grid{
    grid-template-columns:minmax(0,1fr);
    gap:18px;
  }

  .fe-page .fe-package{
    padding:30px;
  }

  .fe-page .fe-package-heading{
    padding-top:28px;
    padding-bottom:25px;
  }

  .fe-page .fe-package-heading h3{
    font-size:36px;
    margin-bottom:20px;
  }

  .fe-page .fe-package-price{
    font-size:62px;
  }

  .fe-page .fe-package-features li{
    font-size:15px;
  }

  .fe-page .fe-package-inclusions{
    padding-bottom:30px;
  }

  .fe-page .fe-investment-note{
    align-items:flex-start;
    flex-direction:column;
    gap:24px;
  }

}

@media(max-width:380px){

  .fe-page .fe-package{
    padding:24px;
  }

  .fe-page .fe-package-price{
    font-size:52px;
  }

}

@media(prefers-reduced-motion:reduce){

  .fe-page .fe-package,
  .fe-page .fe-package-button{
    transition:none;
  }

}

/* =========================================
   Fashion process — tablet
========================================= */

@media(min-width:781px) and (max-width:1100px){

  .fe-page .fe-process-header{
    grid-template-columns:1.1fr 1fr;
    gap:28px;
  }

  .fe-page .fe-process-heading h2{
    font-size:clamp(52px,6vw,76px);
  }

  .fe-page .fe-process-grid{
    grid-template-columns:repeat(4,minmax(0,1fr));
    gap:18px;
  }

  .fe-page .fe-process-step h3{
    font-size:clamp(25px,2.9vw,38px);
  }

  .fe-page .fe-process-description{
    font-size:14px;
  }

}


/* =========================================
   Fashion process — mobile
========================================= */

@media(max-width:780px){

  .fe-page .fe-process{
    padding-top:64px;
    padding-bottom:64px;
  }

  .fe-page .fe-process-header{
    grid-template-columns:minmax(0,1fr);
    gap:36px;
  }

  .fe-page .fe-process-heading h2{
    margin-top:18px;
    font-size:clamp(48px,10vw,78px);
    line-height:1;
  }

  .fe-page .fe-process-testimonial{
    padding:5px 0 5px 24px;
  }

  .fe-page .fe-process-testimonial blockquote{
    font-size:clamp(21px,4.5vw,27px);
    max-width:none;
    width:100%;
    line-height:1.45;
  }

  .fe-page .fe-process-quote-mark{
    font-size:65px;
    height:36px;
  }

  .fe-page .fe-process-author{
    margin-top:20px;
  }

  .fe-page .fe-process-avatar{
    width:44px;
    height:44px;
  }

  .fe-page .fe-process-grid{
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:36px 20px;
    margin-top:48px;
  }

  .fe-page .fe-process-visual{
    height:auto;
    aspect-ratio:4/5;
  }

  .fe-page .fe-process-step .fe-process-image{
    height:100%;
  }

  .fe-page .fe-process-step-number{
    margin-top:18px;
    gap:12px;
  }

  .fe-page .fe-process-step h3{
    margin-top:16px;
    font-size:clamp(29px,5vw,40px);
  }

  .fe-page .fe-process-description{
    margin-top:10px;
    font-size:14px;
    line-height:1.65;
  }

}


/* =========================================
   Fashion process — small mobile
========================================= */

@media(max-width:480px){

  .fe-page .fe-process-grid{
    grid-template-columns:minmax(0,1fr);
    gap:38px;
  }

  .fe-page .fe-process-visual{
    aspect-ratio:4/3;
  }

  .fe-page .fe-process-step h3{
    font-size:36px;
  }

  .fe-page .fe-process-description{
    max-width:none;
    padding-right:0;
    font-size:15px;
  }

}

`;


