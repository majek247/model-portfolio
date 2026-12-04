
import type { Metadata } from 'next';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { cat } from '@/lib/portfolio';
import { site } from '@/lib/site';
import {
  Services,
  Process,
  Questions,
  Enquiry,
} from '@/components/CreativeSections';
import { nutzyImages } from '@/lib/photography';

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

            <Link
              href="/photography"
              className="dual-btn dual-btn-primary"
            >
              View Photography
              <span aria-hidden="true">↗</span>
            </Link>

            <Link
              href="/modelling"
              className="dual-btn dual-btn-outline"
            >
              View Modelling
              <span aria-hidden="true">↗</span>
            </Link>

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

        <Link href="/photography" className="dual-fact">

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
            <p>Fashion, products and executive portraits.</p>
          </div>

        </Link>

        <Link href="/modelling" className="dual-fact">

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
            <p>Editorial, commercial and lifestyle campaigns.</p>
          </div>

        </Link>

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
            <p>From initial concepts to final campaign imagery.</p>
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
            <p>Available for local and international projects.</p>
          </div>

        </a>

      </section>

      {/* =========================================
          SERVICES
      ========================================= */}

      <section
        id="work"
        className="creative-section shell"
      >
        <p className="eyebrow">
          01 / Services &amp; portfolios
        </p>

        <h2>What I can do for you.</h2>

        <Services includeModelling />
      </section>

      {/* =========================================
          SELECTED WORK
      ========================================= */}

      <section className="creative-section shell">

        <p className="eyebrow">
          02 / Selected work
        </p>

        <h2>Nutzy × Ayò.</h2>

        <p className="creative-lead">
          A self-initiated, AI-assisted product campaign
          concept about family, play and sharing.
        </p>

        <Link
          href="/photography/product-photography#nutzy-ayo"
          className="creative-feature"
        >

          <Photo photo={nutzyImages[1]} />

          <div>

            <p className="eyebrow">
              Commercial / Product concept
            </p>

            <h3>Who ate the winning move?</h3>

            <span>Explore the concept ↗</span>

          </div>

        </Link>

        <Link
          className="creative-link"
          href="/modelling#work"
        >
          Explore my modelling portfolio ↗
        </Link>

      </section>

      {/* =========================================
          CREATIVE PROCESS
      ========================================= */}

      <div id="process">
        <Process />
      </div>

      {/* =========================================
          PRICING
      ========================================= */}

      <section
        id="pricing"
        className="creative-section shell"
      >

        <p className="eyebrow">04 / Pricing</p>

        <h2>Invest in the right kind of work.</h2>

        <div className="creative-prices">

          <div>

            <h3>Modelling</h3>

            <p className="creative-price">
              {site.rate}
            </p>

            <p>{site.rateNote}</p>

            <Link
              className="creative-link"
              href="/modelling#booking"
            >
              Book modelling ↗
            </Link>

          </div>

          <div>

            <h3>Photography</h3>

            <p className="creative-price">
              Tailored quotes
            </p>

            <p>
              Based on the creative brief, shoot duration,
              deliverables and intended usage.
            </p>

            <Link
              className="creative-link"
              href="/photography#pricing"
            >
              Explore photography pricing ↗
            </Link>

          </div>

        </div>

      </section>

      {/* =========================================
          ABOUT
      ========================================= */}

      <section
        id="about"
        className="creative-section shell"
      >

        <p className="eyebrow">05 / About</p>

        <div className="creative-about">

          <Photo
            photo={{
              src: '/images/muizherophotographer.png',
              alt: 'Muiz Thomas holding a camera',
            }}
          />

          <div>

            <h2>
              On both sides of the lens.
            </h2>

            <p>
              I’m Muiz Thomas, a model and photographer
              based in Lagos. I bring an understanding
              of expression, styling and composition
              to both sides of the camera, with a focus
              on fashion, commercial imagery and portraits.
            </p>

            <Link
              className="creative-link"
              href="/modelling#about"
            >
              View modelling profile ↗
            </Link>

          </div>

        </div>

      </section>

      <Questions />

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
          background-image: url('/images/muizherophotographer.png');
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

      `}</style>

    </main>
  );
}
