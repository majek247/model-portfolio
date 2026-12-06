import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Enquiry } from '@/components/CreativeSections';
import { siteUrl } from '@/lib/site';

const portrait = '/images/photography/mjighero.png';
const title = 'Freelance Photographer in Lagos, Nigeria | Muiz Thomas';
const description = 'Book Muiz Thomas, a freelance photographer in Lagos, for fashion editorials, product campaigns and executive portraits. View selected work and request a quote.';
const url = new URL('/photography', siteUrl).href;
const product = '/photography/product-photography';
const fashion = '/photography/fashion-editorial';
const portraits = '/photography/executive-portraits';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title, description, url, type: 'website',
    images: [{ url: portrait, alt: 'Muiz Thomas smiling with his camera' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [portrait] },
};

const services = [
  { name: 'Fashion & editorial photography', href: fashion, copy: 'Whether you’re launching a collection or putting together an editorial, I can help shape the creative direction and bring it to life on camera.', link: 'Explore fashion photography' },
  { name: 'Product photography', href: product, copy: 'I help brands show their products in interesting ways, whether that’s a new skincare range, a food campaign or a footwear collection.', link: 'Explore product photography' },
  { name: 'Executive portraits', href: portraits, copy: 'Individual headshots and team portraits for LinkedIn, company websites and press releases. I’ll guide you through posture, expression and wardrobe.', link: 'Explore executive portraits' },
];

 

const steps = [
  {
    number: '01',
    title: 'The brief',
    description:
      'We discuss your ideas, what you want to achieve and where the images will be used. A few references are enough to get started.',
    image: '/images/photography/process/brief.webp',
    alt: 'Visual research and initial photography campaign concept',
  },
  {
    number: '02',
    title: 'Creative direction',
    description:
      'I develop the moodboard and shot list. Together, we agree on the styling, location and visual direction before the shoot.',
    image: '/images/photography/process/direction.webp',
    alt: 'Photography moodboard with visual references and colour palettes',
  },
  {
    number: '03',
    title: 'Shoot day',
    description:
      'I take care of lighting, composition and direction, reviewing the images as we go to make sure everything aligns with the brief.',
    image: '/images/photography/process/shoot.webp',
    alt: 'Photography camera and production setup',
  },
  {
    number: '04',
    title: 'Final images',
    description:
      'We select the strongest images, I refine the final edits and deliver your photographs in the formats you need.',
    image: '/images/photography/process/editing.webp',
    alt: 'Photography editing and final image selection',
  },
];

const questions: [string, string, string?, string?][] = [
  [
    'What should I look for when hiring a freelance photographer in Lagos?',
    'When hiring a freelance photographer in Lagos, assess their portfolio, relevant industry experience and approach to creative direction. Ask how they handle shoot preparation, lighting, styling and editing. Request a written quote that specifies the shoot duration, number of finished images, delivery formats, turnaround time and any additional production or licensing costs.',

  ],
  [
    'How much does it cost to hire a freelance photographer in Lagos?',
    'The cost of hiring me as a freelance photographer in Lagos depends on the scope of your project. I consider the shoot duration, creative requirements, number of finished images and commercial usage. Send me your brief and approximate budget, and I’ll recommend a suitable approach with a clear breakdown of costs.',
  ],
  [
    'Can I hire you for a half-day or full-day photography shoot?',
    'Yes. Half-day sessions are suitable for smaller projects such as individual executive portraits, compact product collections and straightforward lifestyle shoots. Full-day sessions are better suited to campaigns involving multiple products, outfit changes, lighting setups, locations or larger teams. Before recommending either option, I’ll review your shot list, production requirements and the number of images you need.  ',
  ],
  [
    'Do you offer photography packages for brands that need content regularly?',
    'Yes. I can develop recurring photography arrangements for brands that need fresh imagery for social media, e-commerce, product launches, advertising and seasonal campaigns. We can agree on a monthly or quarterly shooting schedule, the number of production days, expected image volumes and delivery deadlines.   ',

  ],
  [
    'What do I need to prepare before I brief a freelance photographer in Lagos?',
    'A useful photography brief should include your business or brand name, the objective of the shoot, the products or people being photographed, your intended audience, preferred dates, location, estimated budget and where the finished images will appear. If available, include brand guidelines, reference images, a moodboard and any specific shots you need. For commercial projects, also mention campaign launch dates, required image dimensions and advertising usage.   ',
  ],
  [
    'How far in advance should I book a freelance photographer in Lagos?',
    'As a general guide, I recommend booking individual portraits and smaller photography sessions one to two weeks in advance. For product campaigns, fashion editorials and larger commercial productions, allow three to six weeks where possible. More complex projects may require additional preparation for creative development, casting, location scouting, studio reservations, styling and production coordination. If you have a fixed campaign launch date, share it during your initial enquiry so we can work backwards and establish realistic deadlines for the shoot, image selection, editing and final delivery. Short-notice bookings are subject to availability and production requirements.',
  ],
  [
    'Are you available for photography assignments outside Lagos and Nigeria?',
    'Absolutely. Although I’m based in Lagos, I’m happy to travel wherever your project takes me. We can discuss your ideas, develop the moodboard and finalise the shoot details remotely. Once we’ve agreed on the location and dates, I’ll prepare a quote that accounts for production and any necessary travel expenses.',
  ],
];




export default function PhotographyPage() {
  const schema = {
    '@context': 'https://schema.org', '@type': 'WebPage', url, name: title, description,
    mainEntity: { '@type': 'Service', name: 'Freelance photography in Lagos',
      serviceType: services.map(s => s.name),
      areaServed: { '@type': 'City', name: 'Lagos, Nigeria' },
      provider: { '@type': 'Person', name: 'Muiz Thomas', jobTitle: 'Photographer', url: siteUrl, image: new URL(portrait, siteUrl).href } },
    hasPart: { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: questions.map(([name, text]) => ({
      '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
    })) },
  };
  return (
    <main id="main" className="mt-photo">
      <style>{styles}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <section className="hero mt-hero" aria-labelledby="mt-title">
        <div className="mt-face">
          <Image src={portrait} alt="Muiz Thomas holding his camera in Lagos" fill priority sizes="(max-width: 780px) 100vw, 65vw" />
        </div>
        <div className="mt-intro">
          <p className="mt-label mt-name">Muiz Thomas</p>
          <h1 id="mt-title">Freelance<br />photographer<br /><em>in Lagos.</em></h1>
          <p className="mt-lead">I’m Muiz, a freelance photographer based in Lagos, Nigeria. I shoot fashion editorials, product campaigns and executive portraits for brands, creative teams and individuals.</p>
          <div className="mt-actions">
            <a className="mt-btn" href="#booking">Enquire about a shoot <span aria-hidden="true">↗</span></a>
    
          </div>
          <p className="mt-label mt-location">Lagos, Nigeria · Available worldwide</p>
        </div>
      </section>

      <section className="mt-zone mt-services" id="services" aria-labelledby="mt-service-title">
        <p className="mt-label">01 / Photography services</p>
        <h2 id="mt-service-title">What I can do for you.</h2>
        <div className="mt-trio">
          {services.map(s => (
            <Link key={s.href} href={s.href} className="mt-service">
              <h3>{s.name}</h3><p>{s.copy}</p><span>{s.link} ↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section
        id="work"
        className="mt-zone mt-work"
        aria-labelledby="mt-work-title"
      >
         <div className="mt-feature-top">
          <p className="mt-label">02 / Selected project</p>
        </div>

        <div className="mt-feature-heading">
          <h2 id="mt-work-title">Featured Work.</h2>
        </div>

        <article className="mt-feature">

          <Link
            href={`${product}/nutzy-ayo`}
            className="mt-feature-image"
            aria-label="View the Nutzy × Ayò campaign"
          >
            <Image
              src="/images/photography/nutzy-ayo/01.webp"
              alt="A Nigerian family playing Ayò with Nutzy crispy peanut snacks"
              fill
              sizes="(max-width: 780px) 100vw, 60vw"
              quality={90}
            />
          </Link>

          <div className="mt-feature-content">

            <p className="mt-label mt-feature-brand">
              Nutzy × Ayò | Product Photography
            </p>

         
            <h3>
           Bringing Nutzy to
              <br className="mt-feature-break" />
              {' '}the family table.
            </h3>

            <p className="mt-feature-description">
  A campaign built around the traditional Yoruba game of Ayò, replacing conventional game pieces with Nutzy Crispy Peanut Snacks.
            </p>


            <Link
              href={`${product}/nutzy-ayo`}
              className="mt-feature-cta"
            >
              View work
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>

        <div className="mt-feature-footer">
          <p className="mt-label">
            01 / Nutzy × Ayò
          </p>

          <p className="mt-label">
            Concept · Creative direction · Image development
          </p>
        </div>
      </section>

      <section
        id="process"
        className="mt-zone mt-rule mt-process"
        aria-labelledby="mt-process-title"
      >

        {/* Section heading and testimonial */}

        <div className="mt-process-header">

          <div className="mt-process-heading">

            <p className="mt-label">
              03 / My process
            </p>

            <h2 id="mt-process-title">
          How we'll 
              <br />
     work together.
            </h2>

          </div>

          <figure className="mt-process-testimonial">

            <span
              className="mt-process-quote-mark"
              aria-hidden="true"
            >
              “
            </span>

            <blockquote>
           What I appreciated about working with Muiz was how efficient everything was. He came prepared, knew exactly what shots we needed and kept things moving throughout the session.
            </blockquote>

            <figcaption className="mt-process-author">

              <div className="mt-process-avatar">
                <Image
                  src="/images/photography/mydeajoje.png"
                  alt="Myde Ajoje"
                  fill
                  sizes="56px"
                />
              </div>

              <div className="mt-process-author-details">

                <p className="mt-process-author-name">
                  Myde Ajoje
                </p>

              </div>

            </figcaption>

          </figure>

        </div>

        {/* Photography process */}

        <ol className="mt-process-grid">

          {steps.map((step, index) => (

            <li
              key={step.number}
              className={`mt-process-step mt-process-step-${index + 1}`}
            >

              <div className="mt-process-visual">

                <div className="mt-process-image">

                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 580px) 90vw, (max-width: 1000px) 45vw, 25vw"
                  />

                </div>

              </div>

              <div className="mt-process-step-number">

                <span className="mt-label">
                  {step.number}
                </span>

                <span
                  className="mt-process-step-line"
                  aria-hidden="true"
                />

              </div>

              <h3>{step.title}</h3>

              <p className="mt-process-description">
                {step.description}
              </p>

            </li>

          ))}

        </ol>

      </section>

  

      <section id="faq" className="mt-zone mt-split mt-rule" aria-labelledby="mt-faq-title">
        <div>  <p className="mt-label">04 / Frequently asked questions</p><h2 id="mt-faq-title">Before you book.</h2></div>
        
    <div className="mt-faq">
  {questions.map(([question, answer, label, href]) => (
    <details key={question} name="mt-photography-faq">
      <summary>{question}</summary>
      <p>{answer}</p>

      {label && href && (
        <Link href={href}>
          {label} {href.startsWith('#') ? '↓' : '↗'}
        </Link>
      )}
    </details>
  ))}
</div>

      </section>
      <Enquiry service="Photography" />
    </main>
  );
}

const styles = `
/* Local selectors keep the existing header, footer and other routes independent. */
main.mt-photo{--mp-paper:#f2eee3;--mp-line:#f2eee333;--mp-muted:#c4c2bc;--mp-gutter:clamp(24px,7vw,180px);--mp-serif:'Cormorant Garamond',Georgia,serif;display:block;width:100%;max-width:none;margin:0;padding:0;background:#101010;color:var(--mp-paper);font:400 clamp(15px,1.05vw,19px)/1.65 Inter,Arial,sans-serif}
.mt-photo *{box-sizing:border-box}
.mt-photo [id]{scroll-margin-top:105px}
.mt-photo :where(.mt-hero,.mt-zone) :where(p,h1,h2,h3,ol){margin:0;padding:0;font-weight:400;color:inherit}
.mt-photo :is(.mt-hero,.mt-zone) a{color:inherit;text-decoration:none}
.mt-photo :is(a,summary):focus-visible{outline:2px solid #c29b62;outline-offset:5px}
.mt-photo .mt-hero{position:relative;display:flex;align-items:center;isolation:isolate;min-height:clamp(720px,53vw,1180px);background:#101010}
.mt-photo .mt-face{
  position:absolute;
  inset:0 0 0 auto;
  width:60%;
  z-index:-1;
  overflow:hidden;
  background:#101010;
}

.mt-photo .mt-face img{
  object-fit:cover;
  object-position:50% top;
}

@media(min-width:781px){
  .mt-photo .mt-face:after{
    content:'';
    position:absolute;
    inset:0;
    pointer-events:none;

    background:
      /* soft transition from the text */
      linear-gradient(
        90deg,
        #101010 0%,
        rgba(16,16,16,.96) 5%,
        rgba(16,16,16,.76) 14%,
        rgba(16,16,16,.40) 24%,
        rgba(16,16,16,.10) 36%,
        transparent 48%
      ),

      /* blend into the navigation */
      linear-gradient(
        180deg,
        #101010 0%,
        #101010 75px,
        rgba(16,16,16,.65) 115px,
        rgba(16,16,16,.18) 175px,
        transparent 245px
      ),

      /* blend into the next section */
      linear-gradient(
        0deg,
        #101010 0%,
        rgba(16,16,16,.94) 5%,
        rgba(16,16,16,.65) 13%,
        rgba(16,16,16,.20) 25%,
        transparent 38%
      ),

      /* subtle cinematic vignette */
      radial-gradient(
        ellipse at 62% 43%,
        transparent 32%,
        rgba(16,16,16,.08) 55%,
        rgba(16,16,16,.42) 100%
      );
  }
}

@media(max-width:780px){
  .mt-photo .mt-face:after{
    content:'';
    position:absolute;
    inset:0;
    pointer-events:none;
  }
}
.mt-photo .mt-intro{width:53%;padding:clamp(128px,9vw,210px) 0 clamp(56px,5vw,110px) var(--mp-gutter)}
.mt-photo .mt-label{font:500 clamp(10px,.68vw,13px)/1.6 Inter,Arial,sans-serif;text-transform:uppercase;letter-spacing:.2em}
.mt-photo .mt-name{display:flex;align-items:center;gap:18px}
.mt-photo .mt-name:before{content:'';height:1px;width:44px;background:#ffffff69}
.mt-photo .mt-hero h1,.mt-photo .mt-zone h2,.mt-photo .mt-zone h3{font:400 clamp(46px,4.4vw,96px)/1.02 var(--mp-serif);letter-spacing:-.047em;text-transform:none}
.mt-photo .mt-hero h1{font-size:clamp(68px,6.8vw,155px);line-height:.91;margin:30px 0}
.mt-photo .mt-hero h1 em{font-family:inherit;font-weight:400;font-style:italic}
.mt-photo .mt-lead{max-width:min(94%,53ch);color:#d7d5cf;text-wrap:pretty}
.mt-photo .mt-actions{display:flex;gap:13px;flex-wrap:wrap;margin-top:32px}
.mt-photo .mt-hero .mt-btn,.mt-photo .mt-zone .mt-btn{display:inline-flex;align-items:center;justify-content:space-between;gap:24px;min-height:52px;border:1px solid var(--mp-paper);padding:14px 22px;background:var(--mp-paper);color:#101010;font:400 clamp(13px,.86vw,16px)/1.4 Inter,Arial,sans-serif}
.mt-photo .mt-btn span{font-size:18px}
.mt-photo .mt-hero .mt-outline{background:transparent;color:var(--mp-paper);border-color:#ffffff91}
.mt-photo .mt-hero .mt-btn:hover,.mt-photo .mt-zone .mt-btn:hover{background:#d8c7ad;color:#101010;border-color:#d8c7ad}
.mt-photo .mt-location{margin-top:28px;color:var(--mp-muted);font-size:10px}
.mt-photo .mt-zone{width:100%;max-width:none;padding:clamp(68px,6.6vw,150px) var(--mp-gutter)}
.mt-photo .mt-zone h2{margin-top:20px}
.mt-photo .mt-zone h3{font-size:clamp(31px,2.45vw,58px);letter-spacing:-.036em;text-wrap:balance}
.mt-photo .mt-trio,.mt-photo .mt-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:clamp(34px,3vw,68px)}
.mt-photo .mt-service{display:flex;flex-direction:column;align-items:flex-start;padding-right:3vw}
.mt-photo .mt-service+.mt-service{border-left:1px solid var(--mp-line);padding-left:3vw}
.mt-photo .mt-service:last-child{padding-right:0}
.mt-photo .mt-service p,.mt-photo .mt-steps p,.mt-photo .mt-price p,.mt-photo .mt-faq p{color:var(--mp-muted);margin-top:18px}
.mt-photo .mt-service span{margin-top:auto;padding-top:27px}
.mt-photo .mt-service span,.mt-photo .mt-row a,.mt-photo .mt-faq a{font-size:.89em;border-bottom:1px solid currentColor;padding-bottom:4px}
.mt-photo .mt-service:hover span,.mt-photo .mt-faq a:hover{color:#ebc591}
/* =========================================
   featured work — editorial campaign
========================================= */

.mt-photo .mt-work{
  background:var(--mp-paper);
  color:#1b1613;
  padding-block:clamp(64px,5.8vw,120px);
}

/* section metadata */

.mt-photo .mt-feature-top{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:24px;
}

.mt-photo .mt-feature-top .mt-label{
  font-size:10px;
  letter-spacing:.21em;
  color:#645e53;
}

/* section heading */

.mt-photo .mt-feature-heading{
  display:flex;
  align-items:flex-end;
  justify-content:space-between;
  gap:24px;
  margin-top:18px;
  padding-bottom:28px;
  border-bottom:1px solid rgba(27,22,19,.22);
}

.mt-photo .mt-feature-heading h2{
  margin:0;
  font-size:clamp(48px,4.6vw,94px);
  line-height:.98;
  letter-spacing:-.05em;
}

/* view all projects */

.mt-photo .mt-feature-all{
  display:inline-flex;
  align-items:center;
  gap:24px;
  flex-shrink:0;
  padding-bottom:7px;
  border-bottom:1px solid #1b1613;
  font-size:14px;
  line-height:1.4;
}

.mt-photo .mt-feature-all span{
  font-size:18px;
  line-height:1;
}

.mt-photo .mt-feature-all:hover{
  opacity:.65;
}

/* main campaign layout */

.mt-photo .mt-feature{
  display:grid;
  grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);
  align-items:stretch;
  gap:0;
  margin-top:30px;
}

/* campaign photography */

.mt-photo .mt-feature-image{
  position:relative;
  display:block;
  width:100%;
  min-height:clamp(360px,34vw,650px);
  overflow:hidden;
  background:#d6c9b8;
}

.mt-photo .mt-feature-image img{
  object-fit:cover;
  object-position:50% 50%;
}

/* campaign copy */

.mt-photo .mt-feature-content{
  display:flex;
  flex-direction:column;
  justify-content:center;
  align-items:flex-start;
  min-width:0;
  padding:
    clamp(30px,4vw,80px)
    0
    clamp(30px,4vw,80px)
    clamp(32px,4.5vw,94px);
}

.mt-photo .mt-feature-brand{
  font-size:11px;
  letter-spacing:.19em;
  color:#645e53;
}

.mt-photo .mt-feature-content h3{
  margin-top:22px;
  font-family:var(--mp-serif);
  font-size:clamp(42px,4.2vw,82px);
  font-weight:400;
  letter-spacing:-.045em;
  line-height:1.02;
  text-wrap:initial;
}

.mt-photo .mt-feature-description{
  width:100%;
  max-width:none;
  margin-top:24px;
  font-size:clamp(14px,1vw,17px);
  line-height:1.65;
  color:#5d574e;
}

/* campaign cta */

.mt-photo .mt-feature-content .mt-feature-cta{
  display:inline-flex;
  align-items:center;
  justify-content:space-between;
  gap:42px;
  min-width:176px;
  min-height:52px;
  margin-top:32px;
  padding:14px 20px;
  background:#1b1613;
  border:1px solid #1b1613;
  color:var(--mp-paper);
  font-size:13px;
  line-height:1.4;
  transition:
    background .25s ease,
    color .25s ease;
}

.mt-photo .mt-feature-cta span{
  font-size:19px;
  line-height:1;
}

.mt-photo .mt-feature-content .mt-feature-cta:hover{
  background:transparent;
  color:#1b1613;
}

/* project disclosure */

.mt-photo .mt-feature-disclosure{
  margin-top:24px;
  font-size:11px;
  line-height:1.6;
  color:#71695e;
}

/* editorial project index */

.mt-photo .mt-feature-footer{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:24px;
  margin-top:28px;
  padding-top:18px;
  border-top:1px solid rgba(27,22,19,.22);
}

.mt-photo .mt-feature-footer .mt-label{
  font-size:10px;
  letter-spacing:.13em;
  color:#645e53;
}

/* subtle image interaction */

@media(prefers-reduced-motion:no-preference){

  .mt-photo .mt-feature-image img{
    transition:transform .65s cubic-bezier(.2,.65,.3,1);
  }

  .mt-photo .mt-feature-image:hover img{
    transform:scale(1.025);
  }

}

/* tablet */

@media(min-width:781px) and (max-width:1100px){

  .mt-photo .mt-feature{
    grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);
  }

  .mt-photo .mt-feature-content{
    padding-left:32px;
  }

  .mt-photo .mt-feature-content h3{
    font-size:clamp(38px,4.5vw,54px);
  }

}

/* mobile */

@media(max-width:780px){

  .mt-photo .mt-feature-top{
    gap:12px;
  }

  .mt-photo .mt-feature-top .mt-label{
    font-size:9px;
    letter-spacing:.14em;
  }

  .mt-photo .mt-feature-discipline{
    display:none;
  }

  .mt-photo .mt-feature-heading{
    align-items:flex-end;
    gap:12px;
    margin-top:16px;
    padding-bottom:22px;
  }

  .mt-photo .mt-feature-heading h2{
    font-size:clamp(38px,8.5vw,58px);
  }

  .mt-photo .mt-feature-all{
    gap:9px;
    font-size:11px;
    white-space:nowrap;
  }

  .mt-photo .mt-feature-all span{
    font-size:15px;
  }

  .mt-photo .mt-feature{
    grid-template-columns:minmax(0,1fr);
    margin-top:22px;
  }

  .mt-photo .mt-feature-image{
    min-height:0;
    aspect-ratio:1.15;
  }

  .mt-photo .mt-feature-content{
    padding:30px 0 8px;
  }

  .mt-photo .mt-feature-content h3{
    margin-top:16px;
    font-size:clamp(43px,10vw,66px);
  }

  .mt-photo .mt-feature-description{
    margin-top:18px;
    max-width:38ch;
    font-size:15px;
  }

  .mt-photo .mt-feature-content .mt-feature-cta{
    margin-top:24px;
    min-height:48px;
  }

  .mt-photo .mt-feature-disclosure{
    margin-top:18px;
  }

  .mt-photo .mt-feature-footer{
    align-items:flex-start;
    flex-direction:column;
    gap:8px;
    margin-top:22px;
    padding-top:16px;
  }

  .mt-photo .mt-feature-footer .mt-label{
    font-size:9px;
  }

}
/* =========================================
   photography process — editorial layout
========================================= */

.mt-photo .mt-process{
  position:relative;
  background:#101010;
  color:var(--mp-paper);
  padding-top:clamp(85px,8vw,160px);
  padding-bottom:clamp(85px,8vw,160px);
  overflow:hidden;
}

/* heading and testimonial */

.mt-photo .mt-process-header{
  display:grid;
  grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);
  align-items:center;
  gap:clamp(32px,4vw,75px);
}

.mt-photo .mt-process-heading{
  min-width:0;
}

.mt-photo .mt-process-heading .mt-label{
  font-size:11px;
  letter-spacing:.22em;
}

.mt-photo .mt-process-heading h2{
  margin-top:24px;
  font-family:var(--mp-serif);
  font-size:clamp(60px,5.8vw,118px);
  font-weight:400;
  letter-spacing:-.05em;
  line-height:.96;
}

/* testimonial */

.mt-photo .mt-process-testimonial{
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  margin:0;
  padding:8px 0 8px clamp(20px,2.5vw,40px);
  border-left:1px solid rgba(242,238,227,.25);
}

.mt-photo .mt-process-quote-mark{
  display:block;
  height:42px;
  font-family:var(--mp-serif);
  font-size:82px;
  font-weight:400;
  line-height:1;
  color:#b2a48e;
}

.mt-photo .mt-process-testimonial blockquote{
  margin:0;
  padding:0;
  border:0;
  font-family:var(--mp-serif);
  font-size:clamp(21px,1.65vw,30px);
  font-style:italic;
  font-weight:400;
  line-height:1.45;
  letter-spacing:-.01em;
  color:var(--mp-paper);
  width:100%;
  max-width:none;
}

/* testimonial author */

.mt-photo .mt-process-author{
  display:flex;
  align-items:center;
  gap:15px;
  margin-top:25px;
}

.mt-photo .mt-process-avatar{
  position:relative;
  flex-shrink:0;
  width:52px;
  height:52px;
  overflow:hidden;
  border-radius:50%;
  background:#252525;
  border:1px solid rgba(242,238,227,.25);
}

.mt-photo .mt-process-avatar img{
  object-fit:cover;
  object-position:center;
}

.mt-photo .mt-process-author-details{
  display:flex;
  flex-direction:column;
  justify-content:center;
  gap:4px;
}

.mt-photo .mt-process-author-name{
  font-size:11px;
  font-weight:500;
  letter-spacing:.17em;
  text-transform:uppercase;
  color:var(--mp-paper);
}

/* main process grid */

.mt-photo .mt-process-grid{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:clamp(16px,2vw,36px);
  align-items:start;
  list-style:none;
  margin-top:clamp(60px,6vw,120px);
  padding:0;
}

.mt-photo .mt-process-step{
  min-width:0;
  list-style:none;
}

/* staggered editorial imagery */

.mt-photo .mt-process-visual{
  display:flex;
  align-items:flex-end;
  width:100%;
  height:clamp(280px,27vw,490px);
}

.mt-photo .mt-process-image{
  position:relative;
  width:100%;
  overflow:hidden;
  background:#24211e;
}

.mt-photo .mt-process-step-1 .mt-process-image{
  height:72%;
}

.mt-photo .mt-process-step-2 .mt-process-image{
  height:88%;
}

.mt-photo .mt-process-step-3 .mt-process-image{
  height:100%;
}

.mt-photo .mt-process-step-4 .mt-process-image{
  height:82%;
}

.mt-photo .mt-process-image img{
  object-fit:cover;
  object-position:center;
}

.mt-photo .mt-process-image:after{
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

/* step number and divider */

.mt-photo .mt-process-step-number{
  display:flex;
  align-items:center;
  gap:18px;
  margin-top:26px;
}

.mt-photo .mt-process-step-number .mt-label{
  flex-shrink:0;
  color:var(--mp-paper);
  font-size:11px;
  letter-spacing:.15em;
}

.mt-photo .mt-process-step-line{
  display:block;
  flex:1;
  height:1px;
  background:rgba(242,238,227,.3);
}

/* step titles */

.mt-photo .mt-process-step h3{
  margin-top:23px;
  font-family:var(--mp-serif);
  font-size:clamp(30px,2.65vw,52px);
  font-weight:400;
  line-height:1.08;
  letter-spacing:-.035em;
  text-wrap:initial;
}

/* step descriptions */

.mt-photo .mt-process-description{
  max-width:35ch;
  margin-top:16px;
  padding-right:6px;
  color:#c4c2bc;
  font-size:clamp(14px,1vw,17px);
  line-height:1.7;
}

/* subtle interaction */

@media(prefers-reduced-motion:no-preference){

  .mt-photo .mt-process-image img{
    transition:transform .7s cubic-bezier(.2,.65,.3,1);
  }

  .mt-photo .mt-process-step:hover img{
    transform:scale(1.035);
  }

}

/* =========================================
   tablet
========================================= */

@media(min-width:781px) and (max-width:1100px){

.mt-photo .mt-process-header{
  grid-template-columns:1.1fr 1fr;
  gap:28px;
}
  .mt-photo .mt-process-heading h2{
    font-size:clamp(52px,6vw,76px);
  }

  .mt-photo .mt-process-grid{
    gap:18px;
  }

  .mt-photo .mt-process-step h3{
    font-size:clamp(25px,2.9vw,38px);
  }

  .mt-photo .mt-process-description{
    font-size:14px;
  }

}

/* =========================================
   mobile and small tablets
========================================= */

@media(max-width:780px){

  .mt-photo .mt-process{
    padding-top:64px;
    padding-bottom:64px;
  }

  .mt-photo .mt-process-header{
    grid-template-columns:minmax(0,1fr);
    gap:36px;
  }

  .mt-photo .mt-process-heading h2{
    margin-top:18px;
    font-size:clamp(48px,10vw,78px);
    line-height:1;
  }

  .mt-photo .mt-process-testimonial{
    padding:5px 0 5px 24px;
  }

  .mt-photo .mt-process-testimonial blockquote{
  font-size:clamp(21px,4.5vw,27px);
  max-width:none;
  width:100%;
  line-height:1.45;
}

  .mt-photo .mt-process-quote-mark{
    font-size:65px;
    height:36px;
  }

  .mt-photo .mt-process-author{
    margin-top:20px;
  }

  .mt-photo .mt-process-avatar{
    width:44px;
    height:44px;
  }

  .mt-photo .mt-process-grid{
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:36px 20px;
    margin-top:48px;
  }

  .mt-photo .mt-process-visual{
    height:auto;
    aspect-ratio:4/5;
  }

  .mt-photo .mt-process-step .mt-process-image{
    height:100%;
  }

  .mt-photo .mt-process-step-number{
    margin-top:18px;
    gap:12px;
  }

  .mt-photo .mt-process-step h3{
    margin-top:16px;
    font-size:clamp(29px,5vw,40px);
  }

  .mt-photo .mt-process-description{
    margin-top:10px;
    font-size:14px;
    line-height:1.65;
  }

}

/* =========================================
   small mobile
========================================= */

@media(max-width:480px){

  .mt-photo .mt-process-grid{
    grid-template-columns:minmax(0,1fr);
    gap:38px;
  }

  .mt-photo .mt-process-visual{
    aspect-ratio:4/3;
  }

  .mt-photo .mt-process-step h3{
    font-size:36px;
  }

  .mt-photo .mt-process-description{
    max-width:none;
    padding-right:0;
    font-size:15px;
  }

}
.mt-photo .mt-rule,.mt-photo #booking{border-top:1px solid var(--mp-line)}
.mt-photo .mt-split{display:grid;grid-template-columns:40% 1fr;gap:7%}
.mt-photo .mt-price p:first-child{margin:0;color:inherit;font-size:1.15em}
.mt-photo .mt-price .mt-btn{margin-top:28px}
.mt-photo .mt-faq details{border-bottom:1px solid var(--mp-line)}
.mt-photo .mt-faq summary{cursor:pointer;display:flex;gap:24px;align-items:center;justify-content:space-between;list-style:none;padding:22px 0;font-size:1.05em;line-height:1.5}
.mt-photo .mt-faq summary::-webkit-details-marker{display:none}
.mt-photo .mt-faq summary:after{content:'+';font:300 26px/1 Arial}
.mt-photo .mt-faq details[open] summary:after{content:'−'}
.mt-photo .mt-faq p{margin:0;max-width:66ch}
.mt-photo .mt-faq details[open] p:last-child{padding-bottom:24px}
.mt-photo .mt-faq a{display:inline-block;margin:14px 0 24px}
.mt-photo #booking{width:100%;max-width:none;padding-inline:0}
.mt-photo #booking .shell.booking-grid{width:100%;max-width:none;margin:0 auto;padding-inline:var(--mp-gutter)}
.mt-photo #booking .booking-right{min-width:0}
@media(prefers-reduced-motion:no-preference){
  .mt-photo .mt-image img{transition:transform .45s}
  .mt-photo .mt-project:hover img{transform:scale(1.035)}
}
@media(max-width:1100px){
  main.mt-photo{--mp-gutter:5vw}
  .mt-photo .mt-steps{grid-template-columns:1fr 1fr;gap:36px}
  .mt-photo .mt-hero h1{font-size:7.15vw}
  .mt-photo .mt-hero{min-height:650px}
  .mt-photo .mt-intro{width:54%}
  .mt-photo .mt-face{width:52%}
  .mt-photo .mt-face img{object-position:46% top}
  .mt-photo .mt-hero .mt-btn{gap:14px;padding:12px 15px}
}
@media(max-width:780px){
  main.mt-photo{--mp-gutter:6vw}
  .mt-photo .mt-hero{display:block;min-height:0}
  .mt-photo .mt-face{position:relative;width:100%;height:clamp(350px,106vw,680px)}
  .mt-photo .mt-face img{object-position:50% 0}
  .mt-photo .mt-face:after{background:linear-gradient(180deg,#101010a1,transparent 27%,transparent 57%,#101010 100%)}
  .mt-photo .mt-intro{width:100%;position:relative;margin-top:-15vw;padding:0 var(--mp-gutter) 26px}
  .mt-photo .mt-hero h1{font-size:clamp(44px,12.7vw,84px);margin:21px 0}
  .mt-photo .mt-lead{max-width:54ch}
  .mt-photo .mt-actions{margin-top:25px;gap:9px}
  .mt-photo .mt-zone{padding-block:54px}
  .mt-photo .mt-trio,.mt-photo .mt-split{grid-template-columns:1fr;gap:26px}
  .mt-photo .mt-work .mt-trio{gap:36px}
  .mt-photo .mt-service,.mt-photo .mt-service+.mt-service{border-left:none;border-top:1px solid var(--mp-line);padding:26px 0 0}
  .mt-photo .mt-service span{padding-top:18px}
  .mt-photo .mt-zone h2{font-size:clamp(39px,9vw,58px)}
  .mt-photo .mt-faq summary{padding:18px 0}
  .mt-photo #booking .shell.booking-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:36px}
}
@media(max-width:520px){
  .mt-photo .mt-steps{grid-template-columns:1fr;gap:24px}
  .mt-photo .mt-steps h3{margin-top:10px}
  .mt-photo .mt-steps p{margin-top:12px}
  .mt-photo .mt-hero .mt-btn{padding:12px;gap:10px;font-size:12px}
  .mt-photo .mt-location{letter-spacing:.14em;font-size:9px}
}
@media(max-width:369px){
  .mt-photo .mt-actions .mt-btn{width:100%}
}

/* photography — homepage alignment */

main.mt-photo{
  --mp-gutter:var(
    --hero-gutter,
    max(4.3%, calc((100% - 1460px) / 2))
  );
  width:100%;
  max-width:none;
  margin:0;
  padding:0;
  background:#101010;
}

/* align every section with the main navigation */

.mt-photo .mt-zone,
.mt-photo #booking .shell.booking-grid{
  width:100%;
  max-width:none;
  padding-inline:var(--mp-gutter);
}

/* full-bleed hero */

body:has(.mt-photo) .mt-photo .hero.mt-hero{
  position:relative;
  width:100%;
  max-width:none;
  height:auto;
  max-height:none;
  aspect-ratio:auto;
  margin:0;
  padding:0;
  background:#101010;
  overflow:hidden;
  isolation:isolate;
}

@media(min-width:781px){

  body:has(.mt-photo) .mt-photo .hero.mt-hero{
    display:flex;
    align-items:center;
    min-height:clamp(720px,87svh,1100px);
  }

  /* extend the portrait behind the navigation */

  .mt-photo .mt-hero .mt-face{
    position:absolute;
    inset:0 0 0 auto;
    width:62%;
    height:100%;
    z-index:-1;
    overflow:hidden;
    background:#101010;
  }

  .mt-photo .mt-hero .mt-face img{
    width:100%;
    height:100%;
    object-fit:cover;
    object-position:50% 15%;
  }

  /* remove the previous heavy black band */

  .mt-photo .mt-hero .mt-face:after{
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

  /* align headline with the muiz logo */

  .mt-photo .mt-hero .mt-intro{
    position:relative;
    z-index:2;
    width:100%;
    max-width:none;
    margin:0;
    padding-top:calc(var(--nav-height,100px) + 65px);
    padding-bottom:80px;
    padding-left:var(--mp-gutter);
    padding-right:var(--mp-gutter);
  }

  .mt-photo .mt-hero h1{
    font-size:clamp(68px,5.8vw,116px);
    line-height:.94;
    letter-spacing:-.055em;
    text-shadow:none;
    margin:25px 0;
  }

  .mt-photo .mt-hero .mt-lead{
    max-width:min(42%,490px);
    font-size:clamp(15px,1vw,18px);
    line-height:1.65;
  }

  .mt-photo .mt-hero .mt-actions{
    margin-top:32px;
  }

  .mt-photo .mt-hero .mt-location{
    margin-top:28px;
  }
}

/* tablet */

@media(min-width:781px) and (max-width:1100px){

  .mt-photo .mt-hero h1{
    font-size:7vw;
  }

  .mt-photo .mt-hero .mt-face{
    width:60%;
  }

  .mt-photo .mt-hero .mt-lead{
    max-width:46%;
  }
}

/* mobile */

@media(max-width:780px){

  body:has(.mt-photo) .mt-photo .hero.mt-hero{
    display:block;
    min-height:0;
    height:auto;
    max-height:none;
    aspect-ratio:auto;
  }

  .mt-photo .mt-hero .mt-face{
    position:relative;
    width:100%;
    height:clamp(390px,115vw,720px);
    margin:0;
  }

  .mt-photo .mt-hero .mt-face img{
    object-position:50% top;
  }

  .mt-photo .mt-hero .mt-face:after{
    background:linear-gradient(
      180deg,
      rgba(16,16,16,.55) 0%,
      transparent 25%,
      transparent 55%,
      rgba(16,16,16,.65) 82%,
      #101010 100%
    );
  }

  .mt-photo .mt-hero .mt-intro{
    position:relative;
    width:100%;
    margin-top:-17vw;
    padding:0 var(--mp-gutter) 45px;
  }
}
`;
