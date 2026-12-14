import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import EditorialGallery from './EditorialGallery';
import styles from './editorial.module.css';

const BASE = '/images/photography/fashion-editorial/estiletta';
const ROUTE = '/photography/fashion-editorial/objects-of-desire';
const TITLE = 'Objects of Desire | Jewellery Fashion Editorial in Lagos';
const DESCRIPTION = 'Objects of Desire, a studio jewellery editorial featuring Esttielewa, styled in red and silver. Photography by Muiz Thomas in Lagos, Nigeria.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: ROUTE },
  openGraph: { title: TITLE, description: DESCRIPTION, url: ROUTE, type: 'website', images: [{ url: `${BASE}/portrait.webp`, width: 1024, height: 1536, alt: 'Esttielewa jewellery editorial' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [`${BASE}/portrait.webp`] },
};

const frames = [
  { src: `${BASE}/portrait.webp`, title: '01 / The gaze', alt: 'Esttielewa wearing a red dress and crystal jewellery, hand across her chest' },
  { src: `${BASE}/silence.webp`, title: '02 / Silence', alt: 'Esttielewa with a finger near her lips against burgundy fabric and reflective surfaces' },
  { src: `${BASE}/gesture.webp`, title: '03 / Gesture', alt: 'Eyes closed, hands framing the face and displaying a statement ring and bracelet' },
  { src: `${BASE}/reflection.webp`, title: '04 / Reflections', alt: 'Frontal portrait with braided hair, necklace and curved mirrors' },
  { src: `${BASE}/jewellery.webp`, title: '05 / The details', alt: 'Close-up of a crystal necklace, statement ring and bracelet against a red dress' },
  { src: `${BASE}/profile.webp`, title: '06 / In profile', alt: 'Side profile with eyes closed and a hand beside a drop earring' },
];

export default function EsttielewaPage() {
  return (
    <main id="main" className={styles.page} data-estiletta-page>
      <section id="estiletta-hero" className={styles.hero}>
        <div className={styles.heroCopy}>
          <Link className={styles.back} href="/photography/fashion-editorial">← Selected work</Link>
          <span className={styles.eyebrow}>Fashion / Studio editorial</span>
          <h1>Objects of Desire</h1>
          <p className={styles.lead}>A studio jewellery editorial with Esttielewa, styled in red and silver, with close-up portraits that bring every stone, reflection and detail into focus.</p>
          <dl className={styles.meta}>
            <div><dt>Location</dt><dd>Lagos, Nigeria</dd></div>
            <div><dt>Frames</dt><dd>06</dd></div>
            <div><dt>Model</dt><dd>Esttielewa</dd></div>
          </dl>
          <Link className={styles.textLink} href="/photography/fashion-editorial#booking">Discuss a similar editorial <span aria-hidden="true">↗</span></Link>
        </div>
        <div className={styles.heroImage}><Image src="/images/photography/fashion-editorial/estiletta/newesttieimage.png" alt={frames[0].alt} fill priority 
        unoptimized
        sizes="100vw"
      /></div>
      </section>

      <section className={styles.context} aria-labelledby="set-title">
        <div className={styles.contextImage}><Image src={frames[4].src} alt={frames[4].alt} fill sizes="(max-width: 760px) 100vw, 45vw" /></div>
        <div className={styles.contextCopy}>
          <span className={styles.eyebrow}>01 / Visual direction</span>
          <h2 id="set-title">The set</h2>
          <p>The editorial was created with Esttielewa around four pieces of jewellery: a floral statement ring, drop earrings, a crystal necklace and a bracelet. Each piece is given its own moment through a combination of portraits and close-up photographs.</p>
          <span className={styles.rule} aria-hidden="true" />
        </div>
      </section>

      <section className={styles.photographs} aria-labelledby="photos-title">
        <div className={styles.sectionHead}>
          <div><span className={styles.eyebrow}>02 / Selected work</span><h2 id="photos-title">The photographs</h2></div>
          <span className={styles.eyebrow}>A selection of 06 frames</span>
        </div>
        <EditorialGallery frames={frames} />
      </section>






<section
  className={styles.credits}
  aria-labelledby="credits-title"
>
  <div className={styles.creditsHeading}>
    <span className={styles.eyebrow}>
      03 / Project credits
    </span>

    <h2 id="credits-title">
      Objects of Desire
    </h2>
  </div>

  <dl>
    <div>
      <dt>Photography</dt>
      <dd>Muiz Thomas</dd>
    </div>

    <div>
      <dt>Model</dt>
      <dd>Esttielewa</dd>
    </div>

    <div>
      <dt>Creative direction</dt>
      <dd>Muiz Thomas</dd>
    </div>

    <div>
      <dt>Location</dt>
      <dd>Lagos, Nigeria</dd>
    </div>
  </dl>
</section>

<section className={styles.cta}>

  <div className={styles.closingGrid}>

    {/* LEFT — COMMISSIONS */}

    <div className={styles.commissionCopy}>

      <span className={styles.eyebrow}>
        Commissions &amp; collaborations
      </span>

<h2>
  Let&apos;s create your
  <br />
  next editorial.
</h2>
      <p className={styles.ctaDescription}>
       
Whether you're launching a jewellery collection or developing a fashion campaign, I can work with you from the initial creative concept through to the final photographs.
      </p>

      <div className={styles.ctaActions}>

        <Link
          href="/photography/fashion-editorial#booking"
          className={styles.primaryButton}
        >
          Discuss your project
          <span aria-hidden="true">↗</span>
        </Link>

      </div>
    </div>

    {/* RIGHT — MODEL TESTIMONIAL */}

    <aside className={styles.closingTestimonial}>

      <span className={styles.eyebrow}>
        From the model
      </span>

      <span
        className={styles.closingQuoteMark}
        aria-hidden="true"
      >
        “
      </span>

      <blockquote>

        <p className={styles.closingQuoteTitle}>
          I felt comfortable throughout,
          and everything went smoothly.
        </p>

        <p className={styles.closingQuoteBody}>
          I really enjoyed shooting with Muiz.
          He’s welcoming, easy to talk to and made
          me feel comfortable in front of the camera. I’d definitely love to shoot with him again. 😊
        </p>

      </blockquote>

      <div className={styles.closingQuoteAuthor}>
        <span>Esttielewa</span>
        <small>Model</small>
      </div>

    </aside>

  </div>

</section>




<div className={styles.return}>
  <Link href="/photography/fashion-editorial">
    ← Back to selected work
  </Link>
</div>
  
  
  
    </main>
  );
}
