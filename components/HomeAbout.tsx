import Image from 'next/image';

const workingPoints = [
  {
    icon: 'camera',
    title: 'Creative input from brief to shoot',
    description:
      'I can work with your existing creative brief or help develop the concept, moodboard and visual direction from scratch.',
  },
  {
    icon: 'people',
    title: 'Working with your creative team',
    description:
      'I work alongside marketing teams, designers, stylists and creative directors, from planning the shoot to delivering the final images.',
  },
  {
    icon: 'calendar',
    title: 'One-off shoots and ongoing projects',
    description:
      'Whether you’re launching a collection, planning a campaign or need fresh imagery throughout the year, we can work around your schedule.',
  },
  {
    icon: 'plane',
    title: 'Available in Nigeria and beyond',
    description:
      'I’m based in Lagos and available to travel for photography and modelling assignments across Nigeria and internationally.',
  },
];

function WorkingIcon({ name }: { name: string }) {
  return (
    <svg
      width="27"
      height="27"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === 'camera' && (
        <>
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z" />
          <circle cx="12" cy="13" r="4" />
        </>
      )}

      {name === 'people' && (
        <>
          <circle cx="9" cy="7" r="3" />
          <path d="M2 21v-3a7 7 0 0 1 14 0v3" />
          <path d="M17 4a3 3 0 0 1 0 6M22 21v-3a7 7 0 0 0-4-6" />
        </>
      )}

      {name === 'calendar' && (
        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </>
      )}

      {name === 'plane' && (
        <>
          <path d="M17 21v-8l4-4c1.5-1.5 1.5-3 .5-4s-2.5-1-4 .5L13 10H5l-2 2 7 2-3 4H4l-1 2 4 1 1 3 2-1v-3l4-3 2 6z" />
        </>
      )}
    </svg>
  );
}

const testimonial = "What I appreciated about working with Muiz was how efficient everything was. He came prepared, knew exactly what shots we needed and kept things moving throughout the session.";

export default function HomeAbout() {
  return (
    <>






      {/* =========================================
          03 / WORKING WITH ME
      ========================================= */}

      <section
        id="process"
        className="mha-working shell"
        aria-labelledby="mha-working-heading"
      >




 <div className="mha-section-label mha-working-label">
  <span>02 / Working with me</span>
  <i aria-hidden="true" />
</div>

<div className="mha-working-grid">

  <div className="mha-working-main">

    <div className="mha-working-header">

      <h2 id="mha-working-heading">
        Good work starts with a conversation.
      </h2>

      <p className="mha-working-intro">
        I work with brands and creative teams to develop
        campaign ideas, plan shoots and create images
        that work across their marketing channels.
      </p>

    </div>

    {/* Working together */}

    <div className="mha-points">


            {workingPoints.map((point) => (
              <div
                className="mha-point"
                key={point.title}
              >
                <div className="mha-point-icon">
                  <WorkingIcon name={point.icon} />
                </div>

                <div className="mha-point-copy">
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </div>
              </div>
                ))}

          </div>

        </div>

        {/* Client testimonial */}
          <figure className="mha-testimonial">

            <span
              className="mha-quote-mark"
              aria-hidden="true"
            >
              “
            </span>

            <blockquote>
              {testimonial}
            </blockquote>

            <figcaption className="mha-client">

              <div className="mha-client-image">
                <Image
                  src="/images/photography/mydeajoje.png"
                  alt="Myde Ajoje"
                  fill
                  sizes="58px"
                />
              </div>

              <div className="mha-client-divider" />

              <div className="mha-client-name">
                Myde Ajoje
              </div>

            </figcaption>

          </figure>

        </div>
      </section>
      





    
      {/* =========================================
          02 / ABOUT ME
      ========================================= */}

      <section
        id="about"
        className="mha-about shell"
        aria-labelledby="mha-about-heading"
      >


            <div className="mha-section-label">
              <span>03 / About me</span>
              <i aria-hidden="true" />
            </div>


        <div className="mha-about-grid">

          <div className="mha-portrait">
            <Image
              src="/images/rectanglecatportrait.png"
              alt="Muiz Thomas, photographer and model based in Lagos, Nigeria"
              fill
              sizes="(max-width: 760px) 100vw, 45vw"
              className="mha-portrait-image"
            />
          </div>

          <div className="mha-about-content">


            <h2 id="mha-about-heading">
              On both sides of
              <br />
              the camera.
            </h2>

            <div className="mha-about-copy">
              <p>
                I’m Muiz Thomas, a photographer and model based in
                Lagos, Nigeria. I’m particularly drawn to fashion,
                people and the creative possibilities of working
                with everyday products.
              </p>

              <p>
                Being a model has changed the way I work as a
                photographer. I know what it feels like to be on set,
                take direction and find the right expression or pose.
                That experience informs how I direct my shoots,
                work with talent and collaborate with creative teams.
              </p>
            </div>

          </div>
        </div>
      </section>


      <style>{`

        /* =========================================
           HOME — ABOUT ME & WORKING WITH ME
        ========================================= */

        .creative-page .mha-about,
        .creative-page .mha-working {
          --mha-accent: var(--paper);
          --mha-paper: #ebe8df;
          --mha-muted: #bbb9b1;
          --mha-line: rgba(235, 232, 223, .16);

          scroll-margin-top: 100px;
        }

        /* Shared section label */

        .mha-section-label {
          display: flex;
          align-items: center;
          gap: 25px;
          margin-bottom: 30px;
        }

        .mha-section-label span {
          flex-shrink: 0;
          color: var(--mha-accent);
          font-family: var(--sans);
          font-size: 10px;
          font-weight: 400;
          letter-spacing: .23em;
          line-height: 1.5;
          text-transform: uppercase;
        }

        .mha-section-label i {
          display: block;
          height: 1px;
          flex: 1;
          background: var(--mha-accent);
          opacity: .4;
        }

        /* =========================================
           ABOUT ME
        ========================================= */

        .creative-page .mha-about {
          padding-top: 85px;
          padding-bottom: 85px;
          border-top: 1px solid var(--mha-line);
        }

   .mha-about-grid {
  display: flex;
  flex-direction: column;
  gap: 40px;
  min-height: 0;
}

        /* About portrait */

     .mha-portrait {
  position: relative;
  overflow: hidden;
  width: 100%;
  aspect-ratio: 21 / 9;
  min-height: 0;
  background: #1a1a18;
}

        .mha-portrait .mha-portrait-image {
          object-fit: cover;
          object-position: center 55%;
        }

        /* About text */
.mha-about-content {
  display: grid;
  grid-template-columns: 46% minmax(0, 1fr);
  column-gap: 6%;
  row-gap: 22px;
  align-items: start;
  padding: 0;
}

.mha-about-content .mha-section-label {
  grid-column: 1 / -1;
  margin-bottom: 0;
}

.mha-about-content h2 {
  grid-column: 1;
  grid-row: 2;
}

.mha-about-content .mha-about-copy {
  grid-column: 2;
  grid-row: 2;
  margin-top: 0;
  max-width: 540px;
}

        .creative-page .mha-about h2,
        .creative-page .mha-working h2 {
          font-family: var(--serif);
          font-weight: 400;
          font-size: clamp(45px, 4.5vw, 76px);
          line-height: 1.02;
          letter-spacing: -.04em;
          color: var(--mha-paper);
          margin: 0;
        }

        .mha-about-copy {
          max-width: 510px;
          margin-top: 32px;
        }

        .creative-page .mha-about-copy p {
          font-family: var(--sans);
          font-size: 15px;
          font-weight: 400;
          line-height: 1.85;
          color: var(--mha-muted);
          margin: 0 0 22px;
        }

        .creative-page .mha-about-copy p:last-child {
          margin-bottom: 0;
        }

        /* =========================================
           WORKING WITH ME
        ========================================= */

   .creative-page .mha-working {
  padding-top: 100px;
  padding-bottom: 100px;
  border-top: 1px solid var(--mha-line);
}


.mha-working-label {
  width: 100%;
  margin-bottom: 38px;
}

.mha-working-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
  align-items: end;
  gap: clamp(32px, 3vw, 55px);
}

.mha-working-main {
  min-width: 0;
}

.mha-working-header {
  max-width: 100%;
  margin-bottom: 55px;
}

.creative-page .mha-working-header h2 {
  font-family: var(--serif);
  font-size: clamp(48px, 4.8vw, 82px);
  font-weight: 400;
  line-height: .98;
  letter-spacing: -.045em;
  max-width: 850px;
  margin: 0;
  color: var(--paper);
}

.creative-page .mha-working-intro {
  font-family: var(--sans);
  font-size: 16px;
  line-height: 1.8;
  font-weight: 400;
  color: var(--mha-muted);
  max-width: 670px;
  margin: 25px 0 0;
}


        /* Working points */
.mha-points {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: stretch;
  gap: 0;
}

.mha-point {
  position: relative;
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  align-items: start;
  gap: 20px;
  padding: 28px 0;
  border: 0;
}

/* Left-hand column */

.mha-point:nth-child(odd) {
  padding-right: 24px;
}

/* Right-hand column */

.mha-point:nth-child(even) {
  padding-left: 24px;
}

/* Horizontal divider between rows */

.mha-point:nth-child(-n+2) {
  border-bottom: 1px solid var(--mha-line);
  padding-top: 0;
}

/* Vertical divider between columns */

.mha-point:nth-child(even)::before {
  content: '';
  position: absolute;
  left: 0;
  top: 28px;
  bottom: 28px;
  width: 1px;
  background: var(--mha-line);
}

.mha-point:nth-child(2)::before {
  top: 0;
}

.mha-point:nth-child(n+3) {
  padding-bottom: 0;
}

.mha-point:nth-child(4)::before {
  bottom: 0;
}

  .mha-point-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--paper);
  border: 1px solid rgba(235, 232, 223, .25);
  border-radius: 0;
}

.mha-point-icon svg {
  width: 25px;
  height: 25px;
  stroke-width: 1.2;
}

.creative-page .mha-point-copy h3 {
  margin: 0 0 12px;
  font-family: var(--serif);
  font-size: clamp(24px, 1.85vw, 30px);
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: -.025em;
  color: var(--paper);
}

.creative-page .mha-point-copy p {
  margin: 0;
  font-family: var(--sans);
  font-size: 14px;
  line-height: 1.75;
  font-weight: 400;
  color: var(--mha-muted);
}

        /* =========================================
           CLIENT TESTIMONIAL
        ========================================= */

.mha-testimonial {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-self: end;
  min-width: 0;
  min-height: 510px;
  margin: 0;
  padding: clamp(35px, 3.6vw, 60px);
  background: var(--paper);
  color: var(--ink);
  border: 0;
  border-radius: 0;
}

        .mha-testimonial::before {
          content: '';
          position: absolute;
          top: 0;
          bottom: 0;
          left: calc(clamp(35px, 4vw, 70px) / -2);
          width: 1px;
          background: var(--mha-line);
        }
.mha-quote-mark {
  display: block;
  font-family: var(--serif);
  font-size: 115px;
  font-weight: 400;
  line-height: .7;
  color: var(--ink);
  opacity: .75;
  margin-bottom: 22px;
}

.creative-page .mha-testimonial blockquote {
  font-family: var(--serif);
  font-size: clamp(30px, 2.45vw, 42px);
  font-weight: 400;
  font-style: italic;
  line-height: 1.23;
  letter-spacing: -.025em;
  color: var(--ink);
  padding: 0;
  margin: 0;
  border: 0;
}

        .mha-client {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-top: 35px;
        }

        .mha-client-image {
          position: relative;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          background: #303126;
        }

        .mha-client-image img {
          object-fit: cover;
          object-position: center;
        }

        .mha-client-divider {
          width: 1px;
          height: 25px;
          background: var(--mha-accent);
          opacity: .65;
        }

 .mha-client-name {
  font-family: var(--sans);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: .15em;
  text-transform: uppercase;
  color: var(--ink);
}

.mha-testimonial .mha-client-divider {
  background: var(--ink);
  opacity: .3;
}

.mha-testimonial .mha-client-image {
  width: 58px;
  height: 58px;
  background: #d5d1c8;
}

.mha-testimonial::before {
  display: none;
}

        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 1100px) {

          .creative-page .mha-about,
          .creative-page .mha-working {
            padding-top: 65px;
            padding-bottom: 65px;
          }

          .mha-about-grid {
            grid-template-columns: 44% 56%;
            min-height: 470px;
          }

          .mha-portrait {
            min-height: 470px;
          }

          .mha-about-content {
            padding: 30px 0 30px 35px;
          }

          .creative-page .mha-about-copy p {
            font-size: 14px;
          }

          .mha-working-grid {
            gap: 35px;
          }

          .mha-point {
            grid-template-columns: 45px minmax(0, 1fr);
            gap: 16px;
          }

          .mha-point-icon {
            width: 45px;
            height: 45px;
          }

          .mha-point-icon svg {
            width: 23px;
            height: 23px;
          }

          .mha-testimonial {
            padding: 30px;
          }

          .mha-testimonial::before {
            left: -18px;
          }
        }

        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 760px) {

          .creative-page .mha-about,
          .creative-page .mha-working {
            padding-top: 45px;
            padding-bottom: 45px;
          }

          .mha-about-grid {
            grid-template-columns: 1fr;
            min-height: 0;
          }

          .mha-portrait {
            min-height: 0;
            aspect-ratio: 4 / 5;
            max-height: 520px;
          }

          .mha-about-content {
            padding: 30px 0 0;
          }

          .mha-section-label {
            gap: 18px;
            margin-bottom: 22px;
          }

          .mha-section-label span {
            font-size: 9px;
            letter-spacing: .18em;
          }

          .creative-page .mha-about h2,
          .creative-page .mha-working h2 {
            font-size: clamp(40px, 10vw, 58px);
            line-height: 1.05;
          }

          .mha-about h2 br,
          .mha-working h2 br {
            display: none;
          }

          .mha-about-copy {
            margin-top: 24px;
          }

          .creative-page .mha-about-copy p {
            font-size: 14px;
            line-height: 1.8;
          }

          .mha-working-header {
            margin-bottom: 30px;
          }

          .mha-working-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .mha-point {
            grid-template-columns: 45px minmax(0, 1fr);
            padding: 20px 0;
            gap: 16px;
          }

          .creative-page .mha-point-copy h3 {
            font-size: 14px;
          }

          .creative-page .mha-point-copy p {
            font-size: 12px;
          }

          .mha-testimonial {
            padding: 32px 26px;
          }

          .mha-testimonial::before {
            display: none;
          }

          .creative-page .mha-testimonial blockquote {
            font-size: 28px;
          }

          .mha-client-image {
            width: 48px;
            height: 48px;
          }

          .mha-client {
            gap: 15px;
            margin-top: 26px;
          }

          .mha-client-name {
            font-size: 10px;
          }
        }



        

        /* Working with me — responsive refinements */

@media (max-width: 1100px) {
  .creative-page .mha-working-header h2 {
    font-size: clamp(42px, 5.5vw, 68px);
  }

  .mha-working-grid {
    gap: 35px;
  }

  .mha-testimonial {
    padding: 35px;
  }
}

@media (max-width: 760px) {
  .creative-page .mha-working {
    padding-top: 50px;
    padding-bottom: 50px;
  }

  .creative-page .mha-working-header h2 {
    font-size: clamp(40px, 9vw, 58px);
  }

  .mha-working-header {
    margin-bottom: 35px;
  }

  .mha-working-grid {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .mha-point {
    grid-template-columns: 48px minmax(0, 1fr);
    gap: 18px;
    padding: 24px 0;
  }

  .mha-point-icon {
    width: 48px;
    height: 48px;
  }

  .creative-page .mha-point-copy h3 {
    font-size: 25px;
  }

  .creative-page .mha-point-copy p {
    font-size: 14px;
  }

  .mha-testimonial {
    padding: 38px 28px;
  }

  .creative-page .mha-testimonial blockquote {
    font-size: 30px;
  }

  .mha-quote-mark {
    font-size: 100px;
  }
}
      `}</style>
    </>
  );
}
