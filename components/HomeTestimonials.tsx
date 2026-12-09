'use client';

import { useState } from 'react';
import Image from 'next/image';

const testimonials = [
{
  name: 'Myde Ajoje',
  image: '/images/photography/mydeajoje.png',
  headline:
    "I liked that he didn’t make the whole process unnecessarily complicated.",
  quote:
    "Muiz understood what we needed from the shoot and came prepared. He knew which shots to prioritise, gave clear directions and made good use of the time we had. We got everything we needed without having to extend the session.",
},
{
  name: 'Esttielewa',
  image: '/images/photography/estielletestimonial.jpg',
  headline:
    'I felt comfortable throughout, and everything went smoothly.',
  quote:
    'I really enjoyed shooting with Muiz. He’s welcoming, easy to talk to and made me feel comfortable in front of the camera. Nothing felt forced or awkward. I’d definitely love to shoot with him again. 😊',
},
];

export default function HomeTestimonials() {
  const slides = testimonials.filter((item) => item.quote.trim());
  const [active, setActive] = useState(0);
   

  const testimonial = slides[active];

const previous = () => {
  setActive((current) =>
    (current - 1 + slides.length) % slides.length
  );
};

const next = () => {
  setActive((current) =>
    (current + 1) % slides.length
  );
};

  return (
    <section
      id="testimonials"
      className="mht-section"
      aria-labelledby="mht-heading"
      aria-roledescription="carousel"
    >
      <div className="shell mht-inner">

        {/* Section label */}

        <div className="mht-label">
          <span>03 / Client testimonials</span>
          <i aria-hidden="true" />
        </div>

        {/* Section heading */}

        <div className="mht-header">
          <h2 id="mht-heading">
A Few Words From People<br/> I’ve Worked With.
          </h2>
        </div>

        {/* Testimonial */}

        <div
          className="mht-slide"
          key={active}
          aria-live="polite"
        >

          <div
            className="mht-quote-mark"
            aria-hidden="true"
          >
            “
          </div>

   <div className="mht-quote-content">

  <blockquote className="mht-testimonial-text">

    {testimonial.headline && (
      <h3 className="mht-testimonial-headline">
        {testimonial.headline}
      </h3>
    )}

    <p className="mht-testimonial-copy">
      {testimonial.quote}
    </p>

  </blockquote>

            <div className="mht-author">

              {testimonial.image && (
                <div className="mht-author-image">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    sizes="64px"
                  />
                </div>
              )}

              <div className="mht-author-name">
                {testimonial.name}
              </div>

            </div>
          </div>

        </div>

        {/* Slider navigation */}

        {slides.length > 1 && (
          <div className="mht-footer">

            <div className="mht-counter">
              <span>
                {String(active + 1).padStart(2, '0')}
              </span>
              <i aria-hidden="true" />
              <span>
                {String(slides.length).padStart(2, '0')}
              </span>
            </div>

            <div className="mht-controls">


              <button
                type="button"
                onClick={previous}
                aria-label="Previous testimonial"
              >
                <svg
                  width="29"
                  height="18"
                  viewBox="0 0 29 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M28 9H2M2 9L9 2M2 9L9 16"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
              >
                <svg
                  width="29"
                  height="18"
                  viewBox="0 0 29 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 9H27M27 9L20 2M27 9L20 16"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </button>

            </div>

          </div>
        )}

      </div>

      <style jsx global>{`

        /* =========================================
           HOMEPAGE — CLIENT TESTIMONIALS
        ========================================= */

     .creative-page .mht-section {
  width: 100%;
  background: transparent;
  color: var(--paper, #ebe8df);
  padding: 85px 0 85px;
  scroll-margin-top: 100px;
}

        .mht-inner {
          position: relative;
        }

        /* Section label */

        .mht-label {
          display: flex;
          align-items: center;
          gap: 28px;
          margin-bottom: 35px;
        }

.mht-label span {
  flex-shrink: 0;
  font-family: var(--sans);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: .22em;
  line-height: 1.5;
  text-transform: uppercase;
  color: var(--paper, #ebe8df);
}

.mht-label i {
  height: 1px;
  flex: 1;
  background: rgba(235, 232, 223, .20);
}

        /* Heading */

        .mht-header {
          margin-bottom: 55px;
        }
.creative-page .mht-header h2 {
  font-family: var(--serif);
  font-size: clamp(42px, 4.5vw, 76px);
  font-weight: 400;
  letter-spacing: -.045em;
  line-height: 1.05;
  color: var(--paper, #ebe8df);
  max-width: none;
  margin: 0;
}

        /* Testimonial layout */
.mht-slide {
  display: grid;
  grid-template-columns: 90px minmax(0, 1fr);
  align-items: start;
  gap: 40px;

  width: 100%;
  min-height: 290px;
  box-sizing: border-box;

  padding: clamp(40px, 5vw, 75px);

  background: var(--paper, #ebe8df);
  color: var(--ink, #111110);

  border: 0;
  border-radius: 0;

  animation: mhtFadeIn 550ms ease both;
}

        .mht-quote-mark {
          font-family: var(--serif);
          font-size: 180px;
          font-weight: 400;
          line-height: .8;
          color: var(--ink, #111110);
          opacity: .75;
        }

        .mht-quote-content {
          border-left: 1px solid rgba(17, 17, 16, .2);
          padding-left: 45px;
        }
.creative-page .mht-quote-content blockquote {
  font-family: var(--serif);
  font-size: clamp(30px, 2.8vw, 48px);
  font-weight: 400;
  font-style: italic;
  line-height: 1.25;
  letter-spacing: -.025em;
  color: var(--ink, #111110);

  max-width: none;
  margin: 0;
  padding: 0;
  border: 0;
}

        /* Client information */

        .mht-author {
          display: flex;
          align-items: center;
          gap: 22px;
          margin-top: 38px;
        }

        .mht-author-image {
          position: relative;
          width: 64px;
          height: 64px;
          flex-shrink: 0;
          border-radius: 50%;
          overflow: hidden;
          background: #d2cec3;
        }

        .mht-author-image img {
          object-fit: cover;
          object-position: center;
        }

        .mht-author-name {
          font-family: var(--sans);
          font-size: 12px;
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: .17em;
          text-transform: uppercase;
          color: var(--ink, #111110);
        }

        /* Slider footer */
.mht-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--paper, #ebe8df);
  border-top: 0;
  margin-top: 28px;
  padding-top: 0;
}

        .mht-counter {
          display: flex;
          align-items: center;
          gap: 18px;
          font-family: var(--sans);
          font-size: 12px;
          letter-spacing: .1em;
        }

   .mht-counter i {
  height: 1px;
  width: 65px;
  background: rgba(235, 232, 223, .35);
}

        .mht-counter span:last-child {
          opacity: .55;
        }

        .mht-controls {
          display: flex;
          align-items: center;
          gap: 12px;
        }


.mht-controls button {
  display: flex;
  align-items: center;
  justify-content: center;
  appearance: none;
  width: 58px;
  height: 48px;
  padding: 0;
  border: 1px solid rgba(235, 232, 223, .25);
  background: transparent;
  color: var(--paper, #ebe8df);
  cursor: pointer;
  transition: background .2s ease,
              color .2s ease;
}

.mht-controls button:hover {
  background: var(--paper, #ebe8df);
  color: var(--ink, #111110);
}



.mht-controls button:focus-visible {
  outline: 2px solid var(--paper, #ebe8df);
  outline-offset: 4px;
}

        /* Slide animation */

        @keyframes mhtFadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Tablet */

        @media (max-width: 1100px) {

          .creative-page .mht-section {
            padding: 65px 0 55px;
          }

          .mht-header {
            margin-bottom: 40px;
          }

          .mht-slide {
            grid-template-columns: 75px minmax(0, 1fr);
            gap: 28px;
            min-height: 250px;
          }

          .mht-quote-mark {
            font-size: 125px;
          }

          .mht-quote-content {
            padding-left: 28px;
          }

        }

        /* Mobile */

        @media (max-width: 760px) {

          .creative-page .mht-section {
            padding: 45px 0 40px;
          }

          .mht-label {
            gap: 18px;
            margin-bottom: 25px;
          }

          .mht-label span {
            font-size: 9px;
          }

          .creative-page .mht-header h2 {
            font-size: clamp(38px, 9vw, 55px);
            line-height: 1.05;
          }

          .mht-header {
            margin-bottom: 30px;
          }

.mht-slide {
  display: flex;
  flex-direction: column;
  gap: 0;
  min-height: 0;
  padding: 32px 25px 35px;
}
          .mht-quote-mark {
            font-size: 110px;
            height: 65px;
          }

          .mht-quote-content {
            border: 0;
            padding: 0;
          }

          .creative-page .mht-quote-content blockquote {
            font-size: clamp(28px, 6.7vw, 36px);
            line-height: 1.3;
          }

          .mht-author {
            margin-top: 28px;
            gap: 16px;
          }

          .mht-author-image {
            width: 50px;
            height: 50px;
          }

          .mht-author-name {
            font-size: 11px;
          }

          .mht-footer {
            margin-top: 35px;
            padding-top: 20px;
          }

          .mht-counter {
            gap: 10px;
            font-size: 10px;
          }

          .mht-counter i {
            width: 32px;
          }

          .mht-controls {
            gap: 8px;
          }

          .mht-controls button {
            width: 44px;
            height: 40px;
          }

          .mht-controls button svg {
            width: 22px;
          }

        }

        @media (prefers-reduced-motion: reduce) {
          .mht-slide {
            animation: none;
          }

          .mht-controls button {
            transition: none;
          }
        }

        /* =========================================
   TESTIMONIAL — HEADLINE & SUPPORTING COPY
========================================= */

.creative-page .mht-quote-content
.mht-testimonial-text {
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
  border: 0;
  font-style: normal;
}


/* Bold testimonial headline */

.creative-page .mht-testimonial-headline {
  font-family: var(--serif);
  font-size: clamp(32px, 3vw, 46px);
  font-weight: 700;
  font-style: normal;
  line-height: 1.18;
  letter-spacing: -0.035em;

  color: var(--ink, #111110);

  width: 100%;
  max-width: none;

  margin: 0 0 24px;
  padding: 0;
}


/* Supporting testimonial copy */

.creative-page .mht-testimonial-copy {
  font-family: var(--sans);
  font-size: clamp(15px, 1.25vw, 18px);
  font-weight: 400;
  font-style: normal;
  line-height: 1.85;
  letter-spacing: 0;

  color: #383730;

  width: 100%;
  max-width: none;

  margin: 0;
  padding: 0;
}


/* Testimonial card */

.mht-slide {
  min-height: 400px;
}


/* Author spacing */

.mht-author {
  margin-top: 32px;
}


/* Tablet */

@media (max-width: 1100px) {

  .creative-page .mht-testimonial-headline {
    font-size: 36px;
    margin-bottom: 20px;
  }

  .creative-page .mht-testimonial-copy {
    font-size: 16px;
  }

  .mht-slide {
    min-height: 350px;
  }

}


/* Mobile */

@media (max-width: 760px) {

  .creative-page .mht-testimonial-headline {
    font-size: clamp(27px, 6.5vw, 34px);
    line-height: 1.2;
    letter-spacing: -0.025em;
    margin-bottom: 18px;
  }

  .creative-page .mht-testimonial-copy {
    font-size: 15px;
    line-height: 1.8;
  }

  .mht-slide {
    min-height: 0;
    padding: 32px 25px 35px;
  }

  .mht-author {
    margin-top: 28px;
  }

}

      `}</style>
    </section>
  );
}