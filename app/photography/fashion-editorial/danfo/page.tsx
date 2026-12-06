import type { Metadata } from 'next';
import Link from 'next/link';
import Photo from '@/components/Photo';

export const metadata: Metadata = {
  title: 'Danfo | Fashion Editorial Photography by Muiz Thomas',
  description:
    'Danfo, a Lagos-inspired fashion editorial photography concept by Muiz Thomas.',
  alternates: {
    canonical: '/photography/fashion-editorial/danfo',
  },
};

const images = Array.from({ length: 5 }, (_, index) => ({
  src: `/images/photography/fashion-editorial/danfo/danfoconcept${index + 1}.png`,
  alt: `Danfo fashion editorial, image ${index + 1}`,
}));

export default function DanfoPage() {
  return (
    <main id="main" className="df-page">

      <style>{styles}</style>

      {/* Project introduction */}

      <section className="df-intro df-wrap">

        <Link
          href="/photography/fashion-editorial"
          className="df-back"
        >
          ← Fashion &amp; editorial photography
        </Link>

        <p className="eyebrow">
          Project 01 / Fashion editorial
        </p>

        <h1>Danfo.</h1>

        <p className="df-description">
          A fashion editorial concept inspired by the
          visual identity of Lagos and its iconic yellow buses.
        </p>

        <div className="df-meta">
          <span>Fashion editorial</span>
          <span>Creative direction</span>
          <span>Lagos, Nigeria</span>
        </div>

      </section>

      {/* Hero image */}

      <section className="df-wrap">

        <div className="df-hero">

          <Photo photo={images[0]} priority />

        </div>

        <div className="df-image-caption">
          <span>01 / Danfo</span>
          <span>Fashion editorial</span>
        </div>

      </section>

      {/* Project gallery */}

      <section className="df-wrap df-gallery-section">

        <div className="df-gallery-heading">

          <p className="eyebrow">
            01 / The editorial
          </p>

          <h2>The series.</h2>

        </div>

        <div className="df-gallery">

          {images.slice(1).map((image, index) => (

            <figure
              className="df-frame"
              key={image.src}
            >

              <div className="df-image">

                <Photo photo={image} />

              </div>

              <figcaption>
                {String(index + 2).padStart(2, '0')} / Danfo
              </figcaption>

            </figure>

          ))}

        </div>

      </section>

      {/* Enquiry */}

      <section className="df-wrap df-contact">

        <p className="eyebrow">
          Have a project in mind?
        </p>

        <h2>
          Let’s create your
          <br />
          next editorial.
        </h2>

        <Link
          href="/photography/fashion-editorial#booking"
          className="df-button"
        >
          Enquire about a shoot ↗
        </Link>

        <Link
          href="/photography/fashion-editorial"
          className="df-back"
        >
          ← Back to fashion photography
        </Link>

      </section>

    </main>
  );
}

const styles = `

.df-page{
  --df-gutter:var(
    --hero-gutter,
    max(4.3%,calc((100% - 1460px)/2))
  );
  --df-paper:#f2eee3;
  --df-muted:#c4c2bc;
  --df-line:rgba(242,238,227,.2);

  width:100%;
  max-width:none;
  margin:0;
  padding:0;
  background:#101010;
  color:var(--df-paper);
}

.df-page *{
  box-sizing:border-box;
}

.df-page .df-wrap{
  width:100%;
  max-width:none;
  margin-inline:auto;
  padding-inline:var(--df-gutter);
}

.df-page .df-intro{
  padding-top:clamp(150px,12vw,240px);
  padding-bottom:40px;
}

.df-page .df-back{
  display:inline-block;
  margin-bottom:30px;
  color:var(--df-muted);
  font-size:12px;
  padding-bottom:5px;
  border-bottom:1px solid var(--df-line);
  text-decoration:none;
}

.df-page h1,
.df-page h2{
  font-family:'Cormorant Garamond',Georgia,serif;
  font-weight:400;
  letter-spacing:-.05em;
  line-height:1;
}

.df-page h1{
  margin:20px 0;
  font-size:clamp(85px,12vw,210px);
}

.df-page h2{
  margin:20px 0 35px;
  font-size:clamp(48px,5vw,95px);
}

.df-page .df-description{
  max-width:560px;
  font-size:16px;
  color:var(--df-muted);
  line-height:1.7;
}

.df-page .df-meta{
  display:flex;
  flex-wrap:wrap;
  gap:12px 25px;
  margin-top:30px;
  font-size:10px;
  letter-spacing:.13em;
  text-transform:uppercase;
}

.df-page .df-hero{
  position:relative;
  width:100%;
  aspect-ratio:16/9;
  overflow:hidden;
}

.df-page .df-hero img{
  width:100%;
  height:100%;
  object-fit:cover;
}

.df-page .df-image-caption{
  display:flex;
  justify-content:space-between;
  gap:15px;
  padding:18px 0;
  border-bottom:1px solid var(--df-line);
  font-size:10px;
  letter-spacing:.15em;
  text-transform:uppercase;
}

.df-page .df-gallery-section{
  padding-top:clamp(70px,8vw,130px);
  padding-bottom:clamp(70px,8vw,130px);
}

.df-page .df-gallery{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:30px 18px;
}

.df-page .df-frame{
  min-width:0;
  margin:0;
}

.df-page .df-image{
  position:relative;
  width:100%;
  aspect-ratio:4/5;
  overflow:hidden;
}

.df-page .df-image img{
  width:100%;
  height:100%;
  object-fit:cover;
}

.df-page .df-frame figcaption{
  margin-top:12px;
  color:var(--df-muted);
  font-size:10px;
  letter-spacing:.15em;
  text-transform:uppercase;
}

.df-page .df-contact{
  border-top:1px solid var(--df-line);
  padding-top:80px;
  padding-bottom:90px;
}

.df-page .df-button{
  display:inline-flex;
  padding:15px 24px;
  background:var(--df-paper);
  color:#101010;
  font-size:13px;
  text-decoration:none;
}

.df-page .df-contact .df-back{
  display:table;
  margin-top:25px;
  margin-bottom:0;
}

@media(max-width:700px){

  .df-page .df-intro{
    padding-top:130px;
  }

  .df-page .df-gallery{
    grid-template-columns:1fr;
    gap:25px;
  }

  .df-page .df-hero{
    aspect-ratio:4/5;
  }

  .df-page .df-contact{
    padding-block:55px;
  }

}

`;