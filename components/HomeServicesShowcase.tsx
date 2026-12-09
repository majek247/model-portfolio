'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { series } from '@/lib/portfolio';

const services = [
  {
    category: 'Photography',
    number: '01',
    title: 'Fashion & editorial photography',
    description:
      'From independent designers to established fashion brands, I photograph collections for lookbooks, campaigns and editorial publications.',
    image:
      '/images/photography/fashion-editorial/canva-portfolio/editorial1.png',
    alt: 'Fashion editorial photography by Muiz Thomas',
    href: '/photography/fashion-editorial',
    position: '50% 40%',
    cta: 'Explore service',
  },
  {
    category: 'Photography',
    number: '02',
    title: 'Product photography',
    description:
      'Concept-led product photography for packaging, advertising campaigns, online stores and social media.',
    image:
      '/images/photography/nutzy-ayo/01.webp',
    alt: 'Nutzy and Ayò product photography campaign concept',
    href: '/photography/product-photography',
    position: '50% 50%',
    cta: 'Explore service',
  },
  {
    category: 'Photography',
    number: '03',
    title: 'Professional headshots',
    description:
      'Individual and team portraits for company websites, leadership profiles, press features and professional use.',
    image: '/images/photography/executive-portraits/portrait-01.webp',
    alt: 'Professional portrait photography by Muiz Thomas',
    href: '/photography/professional-headshots',
    position: '50% 35%',
    cta: 'Explore service',
  },
  {
    category: 'Modelling',
    number: '04',
    title: 'Modelling services',
    description:
      'I work with brands and creative teams on fashion campaigns, beauty editorials, lookbooks and commercial productions.',

      image: series[0].cover.src,
alt: series[0].cover.alt,
href: '/modelling',
position: '50% 0%',


    cta: 'Explore modelling',
  },
];

export default function HomeServicesShowcase() {
  const [active, setActive] = useState(0);

  const service = services[active];

  const previous = () => {
    setActive((current) =>
      (current - 1 + services.length) % services.length
    );
  };

  const next = () => {
    setActive((current) =>
      (current + 1) % services.length
    );
  };

  return (
    <section
      id="work"
      className="mhs-section"
      aria-labelledby="mhs-heading"
    >
      <div className="mhs-layout shell">

        {/* Portfolio photograph */}
        <div className="mhs-visual">
          <Image
            key={service.image}
          src={service.image}
            alt={service.alt}
            fill
            sizes="(max-width: 760px) 100vw, 44vw"
            className="mhs-image"
            style={{
              objectPosition: service.position,
            }}
          />

          <div className="mhs-image-shade" />

          <span className="mhs-image-caption">
            {service.category} / {service.number}
          </span>
        </div>

        {/* Service content */}
        <div className="mhs-content">

          <div className="mhs-header">
            <p className="mhs-eyebrow">
              01 / Services &amp; portfolios
            </p>

       <h2 id="mhs-heading">
  How We Can
  <br />
  Work Together.
</h2>
          </div>

          <div
            className="mhs-service"
            key={active}
            aria-live="polite"
            aria-atomic="true"
          >
            <p className="mhs-service-label">
              {service.category} / {service.number}
            </p>

            <h3>{service.title}</h3>

            <p className="mhs-description">
              {service.description}
            </p>

            <Link
              href={service.href}
              className="mhs-cta"
            >
              {service.cta}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Number navigation */}
          <div
            className="mhs-navigation"
            role="group"
            aria-label="Choose a service"
          >
            {services.map((item, index) => (
              <button
                key={item.number}
                type="button"
                className={
                  active === index
                    ? 'mhs-number mhs-number-active'
                    : 'mhs-number'
                }
                onClick={() => setActive(index)}
                aria-label={item.title}
                aria-pressed={active === index}
              >
                {item.number}
              </button>
            ))}
          </div>

          {/* Previous and next controls */}
          <div className="mhs-controls">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous service"
            >
              <svg
                width="26"
                height="18"
                viewBox="0 0 26 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M25 9H2M2 9L9 2M2 9L9 16"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next service"
            >
              <svg
                width="26"
                height="18"
                viewBox="0 0 26 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 9H24M24 9L17 2M24 9L17 16"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </button>
          </div>

        </div>
      </div>

      <style jsx global>{`
        .creative-page .mhs-section {
       --mhs-accent: var(--paper, #ebe8df);
--mhs-foreground: var(--paper, #ebe8df);
          width: 100%;
          margin: 0;
          padding: 72px 0;
          background: #111110;
          overflow: hidden;
        }

      .mhs-layout {
  display: grid;
  grid-template-columns: 47% minmax(0, 1fr);
  min-height: 740px;
  width: 100%;
  margin: 0 auto;
  align-items: stretch;
}

        /* Large portfolio photograph */

        .mhs-visual {
          position: relative;
          min-width: 0;
          min-height: 680px;
          overflow: hidden;
          background: #191917;
        }

        .mhs-visual .mhs-image {
          object-fit: cover;
          animation: mhsImageIn 650ms ease both;
        }

        .mhs-image-shade {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            0deg,
            rgba(0, 0, 0, 0.35),
            transparent 25%
          );
        }

        .mhs-image-caption {
          position: absolute;
          bottom: 25px;
          left: 28px;
          color: rgba(255, 255, 255, 0.8);
          font-size: 9px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        /* Right-hand content */

 .mhs-content {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: 45px 85px 90px clamp(40px, 4vw, 70px);
}

        .mhs-eyebrow {
          margin: 0 0 25px;
          font-size: 10px;
          line-height: 1.5;
          font-weight: 400;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #c7c4bb;
        }

.creative-page .mhs-header h2 {
  font-family: var(--serif);
  color: var(--mhs-foreground);
  font-size: clamp(48px, 5.2vw, 86px);
  font-weight: 400;
  line-height: 1.02;
  letter-spacing: -0.045em;
  margin: 0;
}

  /* Selected service */

.mhs-service {
  position: relative;
  margin-top: 48px;
  padding: 0 0 0 30px;
  border-left: 1px solid var(--mhs-accent);
  animation: mhsContentIn 450ms ease both;
}

.creative-page .mhs-service-label {
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.18em;
  line-height: 1.5;
  text-transform: uppercase;
  color: #c3c0b6;
  margin: 0 0 22px;
}

 .creative-page .mhs-service h3 {
  font-family: var(--serif);
  max-width: 460px;
  margin: 0 0 20px;
  color: var(--mhs-foreground);
  font-size: clamp(32px, 3.2vw, 50px);
  font-weight: 400;
  line-height: 1.08;
  letter-spacing: -0.025em;
}

.creative-page .mhs-description {
  max-width: 440px;
  color: #c7c4bb;
  font-family: var(--sans);
  font-size: 16px;
  font-weight: 400;
  line-height: 1.8;
  margin: 0 0 34px;
}

        /* Explore service button */

.creative-page .mhs-cta {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;

  gap: 35px;
min-width: 250px;
min-height: 60px;
  max-width: 100%;
  box-sizing: border-box;

  padding: 18px 25px;

  background: var(--paper, #ebe8df);
  color: var(--ink, #111110);

  border: 1px solid var(--paper, #ebe8df);
  border-radius: 0;

  text-decoration: none;
  font-family: var(--sans);
  font-size: 14px;
  font-weight: 500;

  transition:
    background 200ms ease,
    color 200ms ease,
    border-color 200ms ease;
}

.mhs-cta span {
  font-size: 21px;
  line-height: 1;
  transition: transform 200ms ease;
}

 .creative-page .mhs-cta:hover {
  background: transparent;
  color: var(--paper, #ebe8df);
  border-color: var(--paper, #ebe8df);
}
        .mhs-cta:hover span {
          transform: translate(2px, -2px);
        }

        /* Vertical service numbers */

        .mhs-navigation {
          position: absolute;
          right: 26px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 25px 0 25px 15px;
          border-left: 1px solid rgba(255,255,255,0.15);
        }

 .mhs-number {
  appearance: none;
  background: transparent;
  border: 0;
  cursor: pointer;
  color: #777770;
  font: inherit;
  font-size: 13px;
  letter-spacing: 0.1em;
  padding: 13px 7px;
  transition: color 200ms ease;
}

.mhs-number:hover,
.mhs-number-active {
  color: var(--paper, #ebe8df);
}

.mhs-number-active {
  font-weight: 600;
}

        /* Previous and next arrows */

     .mhs-controls {
  display: flex;
  align-items: center;
  gap: 22px;
  position: absolute;
  bottom: 25px;
  right: 5px;
}

.mhs-controls button svg {
  width: 32px;
  height: 22px;
}

        .mhs-controls button {
          appearance: none;
          background: transparent;
          border: 0;
          padding: 10px;
          color: #d6d3c9;
          cursor: pointer;
          transition: color 200ms ease,
                      transform 200ms ease;
        }

        .mhs-controls button:hover {
          color: var(--mhs-accent);
        }

        .mhs-controls button:first-child:hover {
          transform: translateX(-3px);
        }

        .mhs-controls button:last-child:hover {
          transform: translateX(3px);
        }

        .mhs-number:focus-visible,
        .mhs-controls button:focus-visible,
        .mhs-cta:focus-visible {
          outline: 2px solid var(--paper, #ebe8df);
          outline-offset: 5px;
        }

        /* Transitions */

        @keyframes mhsImageIn {
          from {
            opacity: 0;
            transform: scale(1.025);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes mhsContentIn {
          from {
            opacity: 0;
            transform: translateY(9px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Tablet */

        @media (max-width: 1100px) {
          .mhs-layout {
            grid-template-columns: 45% 55%;
            min-height: 570px;
          }

          .mhs-visual {
            min-height: 570px;
          }

          .mhs-content {
            padding: 45px 72px 85px 40px;
          }

          .mhs-service {
            margin-top: 40px;
            padding-left: 23px;
          }

          .mhs-navigation {
            right: 15px;
            padding-left: 10px;
          }

          .mhs-controls {
            right: 40px;
          }
        }

        /* Mobile */

        @media (max-width: 760px) {
          .creative-page .mhs-section {
            padding: 45px 0;
          }

          .mhs-layout {
            grid-template-columns: 1fr;
            min-height: 0;
          }

          .mhs-visual {
            min-height: 0;
            aspect-ratio: 4 / 5;
            max-height: 560px;
          }

          .mhs-content {
            padding: 35px 25px 85px;
          }

          .creative-page .mhs-header h2 {
            font-size: clamp(43px, 10vw, 65px);
          }

          .mhs-header h2 br {
            display: none;
          }

          .mhs-eyebrow {
            margin-bottom: 16px;
          }

          .mhs-service {
            min-height: 270px;
            margin-top: 35px;
            padding-left: 20px;
          }

          .creative-page .mhs-service h3 {
            font-size: 34px;
          }

          .mhs-description {
            font-size: 13px;
            line-height: 1.75;
          }

          .mhs-navigation {
            top: auto;
            bottom: 15px;
            left: 25px;
            right: auto;
            transform: none;
            flex-direction: row;
            padding: 0;
            border-left: 0;
            gap: 8px;
          }

          .mhs-number {
            padding: 12px 8px;
          }

          .mhs-controls {
            bottom: 15px;
            right: 25px;
            gap: 10px;
          }

          .mhs-image-caption {
            bottom: 18px;
            left: 22px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mhs-image,
          .mhs-service {
            animation: none !important;
          }

          .mhs-section * {
            transition: none !important;
          }
        }


/* =========================================
   SERVICES SHOWCASE — FINAL REFINEMENTS
========================================= */

@media (max-width: 1100px) {

  .mhs-layout {
    grid-template-columns: 46% minmax(0, 1fr);
    min-height: 620px;
  }

  .mhs-visual {
    min-height: 620px;
  }

  .mhs-content {
    padding: 35px 60px 80px 30px;
  }

  .creative-page .mhs-header h2 {
    font-size: clamp(45px, 5.5vw, 72px);
  }

  .creative-page .mhs-service h3 {
    font-size: clamp(30px, 3.5vw, 44px);
  }

  .mhs-description {
    font-size: 15px;
  }

  .creative-page .mhs-cta {
    min-width: 190px;
    min-height: 54px;
    font-size: 13px;
  }

}

@media (max-width: 760px) {

  .mhs-layout {
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .mhs-visual {
    min-height: 0;
    aspect-ratio: 4 / 5;
  }

  .mhs-content {
    padding: 35px 0 85px;
  }

  .creative-page .mhs-header h2 {
    font-size: clamp(43px, 10vw, 65px);
  }

  .mhs-service {
    margin-top: 35px;
    padding-left: 22px;
    min-height: 270px;
  }

  .creative-page .mhs-service h3 {
    font-size: 36px;
  }

  .mhs-description {
    font-size: 15px;
    line-height: 1.75;
  }

  .creative-page .mhs-cta {
    min-width: 210px;
    min-height: 54px;
    font-size: 13px;
  }

  .mhs-navigation {
    left: 0;
    bottom: 10px;
  }

  .mhs-controls {
    right: 0;
    bottom: 10px;
    gap: 12px;
  }

  .mhs-controls button svg {
    width: 26px;
    height: 18px;
  }

  .mhs-number {
    font-size: 11px;
  }

}


/* SERVICES — SPACING REFINEMENTS */

@media (max-width: 1100px) {

  .mhs-content {
    padding: 35px 65px 85px 30px;
  }

  .mhs-service {
    margin-top: 38px;
    padding-left: 22px;
  }

  .creative-page .mhs-description {
    font-size: 15px;
    margin-bottom: 28px;
  }

  .creative-page .mhs-cta {
    min-width: 190px;
  }

}

@media (max-width: 760px) {

  .mhs-content {
    padding: 35px 0 85px;
  }

  .mhs-service {
    margin-top: 32px;
    padding-left: 22px;
    min-height: 0;
  }

  .creative-page .mhs-service-label {
    margin-bottom: 16px;
  }

  .creative-page .mhs-service h3 {
    font-size: 36px;
    margin-bottom: 18px;
  }

  .creative-page .mhs-description {
    font-size: 15px;
    margin-bottom: 26px;
  }

  .creative-page .mhs-cta {
    min-width: 210px;
    min-height: 54px;
  }

}

      `}</style>
    </section>
  );
}
