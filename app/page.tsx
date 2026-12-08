  import HomeServicesShowcase from '@/components/HomeServicesShowcase';
import HomeTestimonials from '@/components/HomeTestimonials';
 
import type { Metadata } from 'next';

import {
  Questions,
  Enquiry,
} from '@/components/CreativeSections';
export const metadata: Metadata = {
  title: {
    absolute: 'Muiz Thomas | Photographer & Model in Lagos, Nigeria',
  },
  description:
    'Fashion and editorial photography, commercial product photography, executive portraits and modelling. Based in Lagos, available internationally.',
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return (
    <main id="main" className="creative-page">

      {/* =========================================
          NEW HOMEPAGE HERO
      ========================================= */}

      <section
        className="dual-home-hero"
        aria-labelledby="dual-hero-heading"
      >

        <div
          className="dual-hero-portrait dual-hero-left"
          aria-hidden="true"
        />

        <div
          className="dual-hero-portrait dual-hero-right"
          aria-hidden="true"
        />

        <div className="dual-hero-shade" />

        <div className="dual-hero-content">

          <p className="dual-hero-eyebrow">
            <span />
            MUIZ THOMAS
            <span />
          </p>

          <h1 id="dual-hero-heading">
            Photographer
            <br />
            <em>&amp; Model.</em>
          </h1>

          <p className="dual-hero-description">
          From fashion editorials and commercial campaigns to executive portraits, I work with brands and creative teams as both a photographer and model. </p>

          <div className="dual-hero-actions">

            <a
          href="/freelance-photographer-in-lagos"
              className="dual-btn dual-btn-primary"
            >
              View Photography
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="/modelling"
              className="dual-btn dual-btn-outline"
            >
              View Modelling
              <span aria-hidden="true">↗</span>
            </a>

          </div>

          <p className="dual-hero-location">
            LAGOS, NIGERIA · AVAILABLE WORLDWIDE
          </p>

        </div>

      </section>

      {/* =========================================
          INTRODUCTION STRIP
      ========================================= */}

      <section
        className="dual-home-facts"
        aria-label="Creative services and availability"
      >

        <a href="/freelance-photographer-in-lagos" className="dual-fact">

          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z" />
            <circle cx="12" cy="13" r="4" />
          </svg>

          <div>
            <h3>Photographer</h3>
            <p>Fashion editorials, product campaigns and executive portraits.</p>
          </div>

        </a>

        <a href="/modelling" className="dual-fact">

          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="7" r="4" />
            <path d="M3 22v-2a9 9 0 0 1 18 0v2" />
          </svg>

          <div>
            <h3>Model</h3>
            <p>Fashion, beauty, lifestyle and commercial modelling.</p>
          </div>

        </a>

        <a href="#process" className="dual-fact">

          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m12 2 10 5-10 5L2 7l10-5Z" />
            <path d="m2 12 10 5 10-5" />
            <path d="m2 17 10 5 10-5" />
          </svg>

          <div>
            <h3>Creative Direction</h3>
            <p>Campaign concepts, moodboards, styling and visual execution.</p>
          </div>

        </a>

        <a href="#booking" className="dual-fact">

          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>

          <div>
            <h3>Based in Lagos</h3>
            <p>Available for shoots across Nigeria and internationally.</p>
          </div>

        </a>

      </section>

      {/* =========================================
          SERVICES
      ========================================= */}

    <HomeServicesShowcase />

<div id="process" className="home-working-faq">
  <Questions />
</div>

<HomeTestimonials />

<Enquiry />

{/* =========================================
    HOMEPAGE HERO STYLING
========================================= */}


      <style>{`

        .dual-home-hero {
          position: relative;
          width: 100%;
          min-height: 600px;
          height: clamp(600px, 44vw, 820px);
          background: #10100f;
          isolation: isolate;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dual-hero-portrait {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 42%;
          background-repeat: no-repeat;
          background-size: cover;
          z-index: -3;
        }

        .dual-hero-left {
          left: 0;
          background-image: url('/images/photography/mjighero.png');
          background-position: 42% center;
          mask-image: linear-gradient(
            to right,
            #000 0%,
            #000 62%,
            transparent 100%
          );
        }

        .dual-hero-right {
          right: 0;
          background-image: url('/images/muizrealheromodel.png');
          background-position: 55% center;
          mask-image: linear-gradient(
            to left,
            #000 0%,
            #000 62%,
            transparent 100%
          );
        }

        .dual-hero-shade {
          position: absolute;
          inset: 0;
          z-index: -2;
          pointer-events: none;
          background:
            linear-gradient(
              to top,
              #10100f 0%,
              rgba(16,16,15,.15) 25%,
              transparent 50%
            ),
            linear-gradient(
              to bottom,
              rgba(16,16,15,.2),
              transparent 20%
            );
        }

        .dual-hero-content {
          position: relative;
          width: min(46%, 740px);
          text-align: center;
          padding: 45px 10px 65px;
          z-index: 2;
        }

        .dual-hero-eyebrow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          font-family: var(--sans);
          font-size: 12px;
          font-weight: 400;
          letter-spacing: .35em;
          color: var(--paper);
        }

        .dual-hero-eyebrow span {
          display: inline-block;
          width: 35px;
          height: 1px;
          background: var(--line);
        }

        .creative-page .dual-home-hero h1 {
          font-family: var(--serif);
          font-size: clamp(65px, 6.4vw, 116px);
          font-weight: 400;
          line-height: .88;
          letter-spacing: -.045em;
          margin: 28px 0 30px;
          color: var(--paper);
          text-shadow: 0 3px 25px rgba(0,0,0,.25);
        }

        .dual-home-hero h1 em {
          font-weight: 400;
          font-style: italic;
        }

     .creative-page .dual-hero-description {
  font-family: var(--sans);
  font-size: clamp(14px, 1.12vw, 18px);
  line-height: 1.7;
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
  color: #d5d1c8;
  text-wrap: balance;
}

        .dual-hero-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          gap: 16px;
          margin-top: 36px;
        }

        .dual-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          padding: 16px 23px;
          min-height: 54px;
          font-family: var(--sans);
          font-size: 13px;
          font-weight: 400;
          border: 1px solid var(--paper);
          transition:
            background .25s ease,
            color .25s ease;
        }

        .dual-btn span {
          font-size: 17px;
        }

        .dual-btn-primary {
          background: var(--paper);
          color: var(--ink);
        }

        .dual-btn-primary:hover {
          background: transparent;
          color: var(--paper);
        }

        .dual-btn-outline {
          background: transparent;
          color: var(--paper);
        }

        .dual-btn-outline:hover {
          background: var(--paper);
          color: var(--ink);
        }

        .creative-page .dual-hero-location {
          font-size: 9px;
          letter-spacing: .23em;
          color: var(--muted);
          margin-top: 34px;
        }

        /* Introduction strip */

        .dual-home-facts {
          width: 100%;
          max-width: 1600px;
          margin: 0 auto;
          padding: 28px max(5%, calc((100% - 1460px) / 2)) 42px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          background: var(--ink);
        }

        .dual-fact {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          padding: 6px 25px;
          border-right: 1px solid var(--line);
          transition: opacity .2s ease;
        }

        .dual-fact:hover {
          opacity: .7;
        }

        .dual-fact:first-child {
          padding-left: 0;
        }

        .dual-fact:last-child {
          padding-right: 0;
          border-right: 0;
        }

        .dual-fact svg {
          flex-shrink: 0;
          margin-top: 5px;
          color: var(--paper);
        }

        .creative-page .dual-fact h3 {
          font-family: var(--serif);
          font-size: 25px;
          font-weight: 400;
          line-height: 1.1;
          margin: 0 0 7px;
        }

        .creative-page .dual-fact p {
          font-family: var(--sans);
          font-size: 12px;
          line-height: 1.5;
          color: var(--muted);
          max-width: 220px;
        }

        /* Tablet */

        @media (max-width: 1100px) {

          .dual-home-hero {
            height: 580px;
            min-height: 580px;
          }

          .dual-hero-content {
            width: 53%;
          }

          .creative-page .dual-home-hero h1 {
            font-size: clamp(55px, 7.4vw, 85px);
          }

          .dual-fact {
            padding-inline: 16px;
            gap: 12px;
          }

          .creative-page .dual-fact h3 {
            font-size: 21px;
          }

          .dual-fact svg {
            width: 24px;
            height: 24px;
          }

        }

        /* Mobile */

        @media (max-width: 760px) {

          .dual-home-hero {
            height: auto;
            min-height: 0;
            padding-top: 260px;
            padding-bottom: 35px;
            align-items: flex-end;
          }

          .dual-hero-portrait {
            height: 330px;
            width: 52%;
            bottom: auto;
            background-size: cover;
          }

          .dual-hero-left {
            background-position: 42% top;
            mask-image: linear-gradient(
              to right,
              #000 75%,
              transparent 100%
            );
          }

          .dual-hero-right {
            background-position: 45% top;
            mask-image: linear-gradient(
              to left,
              #000 75%,
              transparent 100%
            );
          }

          .dual-hero-shade {
            background: linear-gradient(
              to bottom,
              transparent 140px,
              #10100f 340px
            );
          }

          .dual-hero-content {
            width: 100%;
            padding: 0 22px;
          }

          .creative-page .dual-home-hero h1 {
            font-size: clamp(55px, 12vw, 84px);
            margin: 22px 0;
          }

          .dual-hero-eyebrow {
            font-size: 10px;
            letter-spacing: .25em;
          }

          .dual-hero-eyebrow span {
            width: 22px;
          }

          .creative-page .dual-hero-description {
            font-size: 14px;
            max-width: 340px;
          }

          .dual-hero-actions {
            gap: 10px;
            margin-top: 28px;
          }

          .dual-btn {
            padding: 13px 14px;
            font-size: 11px;
            gap: 10px;
            min-height: 48px;
          }

          .creative-page .dual-hero-location {
            font-size: 8px;
            letter-spacing: .17em;
            margin-top: 24px;
          }

          .dual-home-facts {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px 0;
            padding: 24px 20px 35px;
          }

          .dual-fact,
          .dual-fact:first-child,
          .dual-fact:last-child {
            padding: 0 12px;
          }

          .dual-fact:nth-child(odd) {
            padding-left: 0;
          }

          .dual-fact:nth-child(even) {
            border-right: 0;
          }

          .creative-page .dual-fact h3 {
            font-size: 22px;
          }

          .creative-page .dual-fact p {
            font-size: 11px;
          }

        }

        /* =========================================
   HOMEPAGE — WORKING WITH ME / FAQ
========================================= */

.creative-page .home-working-faq {
  --faq-paper: var(--paper, #ebe8df);
  --faq-muted: #bdbbb4;
  --faq-line: rgba(235, 232, 223, .18);

  width: 100%;
  scroll-margin-top: 100px;
}

/* Main section */

.creative-page .home-working-faq section {
  padding-top: 85px;
  padding-bottom: 100px;
}

/* Section label and horizontal rule */

.creative-page .home-working-faq .eyebrow {
  display: flex;
  align-items: center;
  gap: 28px;
  width: 100%;

  margin: 0 0 30px;

  font-family: var(--sans);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: .22em;
  text-transform: uppercase;
  color: var(--faq-paper);
}

.creative-page .home-working-faq .eyebrow::after {
  content: '';
  display: block;
  flex: 1;
  height: 1px;
  background: var(--faq-line);
}

/* Main heading */

.creative-page .home-working-faq h2 {
  font-family: var(--serif);
  font-size: clamp(48px, 5vw, 82px);
  font-weight: 400;
  line-height: 1.02;
  letter-spacing: -.045em;

  color: var(--faq-paper);
  max-width: none;
  margin: 0 0 50px;
}

/* Individual FAQ rows */

.creative-page .home-working-faq details {
  position: relative;
  min-width: 0;
  margin: 0;
  padding: 0;

  border: 0;
  border-bottom: 1px solid var(--faq-line);
  border-radius: 0;
  background: transparent;
}

/* Question typography */

.creative-page .home-working-faq details summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;

  min-height: 94px;
  padding: 25px 0;

  font-family: var(--serif);
  font-size: clamp(23px, 1.8vw, 30px);
  font-weight: 400;
  line-height: 1.25;
  letter-spacing: -.015em;

  color: var(--faq-paper);
  cursor: pointer;
  list-style: none;

  transition: opacity 200ms ease;
}

/* Remove the default triangle */

.creative-page .home-working-faq summary::-webkit-details-marker {
  display: none;
}

.creative-page .home-working-faq summary::marker {
  content: '';
}

/* Plus and minus controls */

.creative-page .home-working-faq details summary::after {
  content: '+';

  display: flex;
  align-items: center;
  justify-content: center;

  width: 38px;
  height: 38px;
  flex-shrink: 0;

  font-family: var(--sans);
  font-size: 23px;
  font-weight: 300;
  line-height: 1;

  color: var(--faq-paper);
  border: 1px solid var(--faq-line);

  transition:
    background 200ms ease,
    color 200ms ease,
    border-color 200ms ease;
}

/* Open question */

.creative-page .home-working-faq details[open] summary::after {
  content: '−';
  background: var(--faq-paper);
  color: #111110;
  border-color: var(--faq-paper);
}

.creative-page .home-working-faq details summary:hover::after {
  background: var(--faq-paper);
  color: #111110;
  border-color: var(--faq-paper);
}

/* FAQ answer */

.creative-page .home-working-faq details p {
  font-family: var(--sans);
  font-size: 15px;
  font-weight: 400;
  line-height: 1.85;

  color: var(--faq-muted);
  max-width: 95%;

  margin: 0;
  padding: 0 35px 28px 0;
}

/* Keyboard accessibility */

.creative-page .home-working-faq summary:focus-visible {
  outline: 1px solid var(--faq-paper);
  outline-offset: 5px;
}

/* =========================================
   TABLET
========================================= */

@media (max-width: 1100px) {

  .creative-page .home-working-faq section {
    padding-top: 65px;
    padding-bottom: 75px;
  }

  .creative-page .home-working-faq h2 {
    font-size: clamp(42px, 5.5vw, 68px);
    margin-bottom: 35px;
  }

  .creative-page .home-working-faq details summary {
    font-size: 24px;
    min-height: 85px;
    padding: 22px 0;
  }

}

/* =========================================
   MOBILE
========================================= */

@media (max-width: 760px) {

  .creative-page .home-working-faq section {
    padding-top: 45px;
    padding-bottom: 50px;
  }

  .creative-page .home-working-faq .eyebrow {
    gap: 18px;
    margin-bottom: 24px;
    font-size: 9px;
  }

  .creative-page .home-working-faq h2 {
    font-size: clamp(40px, 10vw, 58px);
    margin-bottom: 28px;
  }

  .creative-page .home-working-faq details summary {
    font-size: 23px;
    min-height: 78px;
    padding: 20px 0;
    gap: 18px;
  }

  .creative-page .home-working-faq details summary::after {
    width: 32px;
    height: 32px;
    font-size: 20px;
  }

  .creative-page .home-working-faq details p {
    font-size: 14px;
    line-height: 1.8;
    padding: 0 15px 24px 0;
  }

}

      `}</style>

    </main>
  );
}
