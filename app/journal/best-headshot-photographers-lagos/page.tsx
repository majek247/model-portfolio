import type { Metadata } from 'next';
import PostLayout from '@/components/PostLayout';
import { ArticleCTA } from '@/components/journal/Editorial';


// ============================================
// ARTICLE CONFIGURATION
// ============================================

const TITLE =
  'Top 5 Professional Headshot Photographers in Lagos';

const DESCRIPTION =
  'Compare five professional headshot photographers in Lagos by their portrait styles, corporate photography services, pricing and suitability for individuals, executives and business teams.';

const DATE = '2026-12-09';

const HERO =
  "/images/photography/latestmjhero.png";

const URL =
  '/journal/best-headshot-photographers-lagos';


// ============================================
// SEO METADATA
// ============================================

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },

  description: DESCRIPTION,

  alternates: {
    canonical: URL,
  },

  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'article',
    url: URL,
    images: [HERO],
    publishedTime: DATE,
  },

  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO],
  },
};


// ============================================
// ARTICLE STRUCTURED DATA
// ============================================

const schema = {
  '@context': 'https://schema.org',

  '@type': 'Article',

  headline: TITLE,

  description: DESCRIPTION,

  datePublished: DATE,

  author: {
    '@type': 'Person',
    name: 'Muiz Thomas',
    url: 'https://www.muizthomas.com/',
  },

  image:
    'https://www.muizthomas.com' + HERO,

  mainEntityOfPage:
    'https://www.muizthomas.com' + URL,
};


// ============================================
// ARTICLE
// ============================================

export default function JournalArticle() {
  return (
    <PostLayout
      title={TITLE}
      excerpt={DESCRIPTION}
      date={DATE}
      heroImage={HERO}
    >

      {/* ====================================
          INTRODUCTION
      ==================================== */}

<p>
  Most people getting a professional headshot have never had one taken
  before. They’re founders, lawyers, consultants and executives who just
  need a photograph that represents them well, and that means the
  photographer’s ability to direct people matters as much as their
  portfolio.
</p>

<p>
  With that in mind, I’ve shortlisted five Lagos headshot photographers and studios worth
  considering. My own services are included, so this isn’t an independent
  ranking. I’ve compared specialisations, publicly available work and
  pricing so you can decide who to approach.
</p>

    

      {/* ====================================
          PHOTOGRAPHER COMPARISON TABLE
      ==================================== */}

      <h2 data-toc="Photographers at a glance">
        Top 5 Professional Headshot Photographers
        in Lagos at a Glance
      </h2>

      <div style={{ overflowX: 'auto' }}>

        <table>

          <thead>

            <tr>

              <th>
                Photographer
              </th>

              <th>
                Best for
              </th>

              <th>
                Pricing
              </th>

            </tr>

          </thead>

          <tbody>

            <tr>

              <td>
                <a href="#muiz-thomas">
                  Muiz Thomas
                </a>
              </td>

              <td>
                Natural professional headshots, executive
                portraits and on-site corporate team photography
              </td>

              <td>
                ₦50,000–₦250,000+
              </td>

            </tr>

            <tr>

              <td>
                <a href="#rani-tahouf">
                  Rani Tahouf
                </a>
              </td>

              <td>
                Executive portraits, personal branding
                and corporate photography
              </td>

              <td>
                Request current quote
              </td>

            </tr>

            <tr>

              <td>
                <a href="#purple-crib-studios">
                  Purple Crib Studios
                </a>
              </td>

              <td>
                Corporate staff headshots and
                on-location office sessions
              </td>

              <td>
                Request current quote
              </td>

            </tr>

            <tr>

              <td>
                <a href="#polad-media">
                  Polad Media
                </a>
              </td>

              <td>
                Brand-consistent corporate headshots
                and wider commercial content production
              </td>

              <td>
                Request current quote
              </td>

            </tr>

            <tr>

              <td>
                <a href="#nimz-studios">
                  Nimz Studios
                </a>
              </td>

              <td>
                Executive personal branding,
                leadership portraits and motion content
              </td>

              <td>
                Executive sessions from ₦1,200,000
              </td>

            </tr>

          </tbody>

        </table>

      </div>

      <p>

        <em>
          Published services, portfolio information and available
          pricing were checked on 10 December 2026. This shortlist
          includes my own photography services and is based on
          publicly available information rather than independent
          testing or firsthand experience with every provider.
        </em>

      </p>


      {/* ====================================
          01 / MUIZ THOMAS
      ==================================== */}

      <h2
        id="muiz-thomas"
        data-toc="Muiz Thomas"
      >
        1. Muiz Thomas: Best for Natural Professional
        Headshots and Corporate Team Photography
      </h2>


<p>
  I come from an advertising background, so when a company approaches me
  for corporate portraits, I’m interested in more than getting everyone
  nicely lit and looking presentable. I want to understand how the
  business wants to be perceived and where those photographs will be
  used.
</p>

<p>
  That doesn’t mean we need three meetings and a 20-page creative brief
  to organise a headshot session. I like to keep the preparation
  proportionate to the assignment.
</p>

<p>
  My{' '}
  <a
    href="/photography/professional-headshots#fe-work-title"
    target="_blank"
    rel="noopener noreferrer"
  >
    professional headshot and corporate photography portfolio
  </a>{' '}
  should give you an idea of my visual approach.
</p>

<figure style={{ margin: '24px 0 32px' }}>

  <a
    href="/photography/professional-headshots#fe-work-title"
    target="_blank"
    rel="noopener noreferrer"
  >

    <img
      src="/images/journal/portraitportfolio.png"
      alt="Muiz Thomas professional headshot, executive portrait and corporate team photography portfolio in Lagos"
      loading="lazy"
      style={{
        width: '100%',
        height: 'auto',
        display: 'block',
        borderRadius: '4px',
        cursor: 'pointer',
      }}
    />

  </a>

</figure>

<p>
  Depending on your requirements, you can book me for:
</p>

<ul>
  <li>
    <strong>
      Professional headshots:
    </strong>{' '}
    Individual portraits for LinkedIn, professional profiles and company
    websites.
  </li>

  <li>
    <strong>
      Executive portraits and personal branding:
    </strong>{' '}
    A collection of photographs for media appearances, speaker profiles,
    press releases and leadership pages.
  </li>

  <li>
    <strong>
      Corporate team photography:
    </strong>{' '}
    Office-based sessions with consistent lighting, backgrounds and
    framing across your entire team.
  </li>
</ul>


    

      {/* MUIZ HEADSHOT PHOTOGRAPHY PRICING */}

      <h3>
        Professional Headshot Packages and Pricing
      </h3>

      <p>
        I’ve structured my portrait packages around
        three different requirements: individuals who
        need a straightforward headshot, business leaders
        who need a wider selection of branding images
        and companies photographing several employees.
      </p>

      <div style={{ overflowX: 'auto' }}>

        <table>

          <thead>

            <tr>

              <th>
                Package
              </th>

              <th>
                Price
              </th>

              <th>
                Shoot duration
              </th>

              <th>
                Deliverables
              </th>

              <th>
                Turnaround
              </th>

            </tr>

          </thead>

          <tbody>

            <tr>

              <td>
                Professional Headshots
              </td>

              <td>
                ₦50,000
              </td>

              <td>
                Up to 45 minutes
              </td>

              <td>
                1 person, 2 outfits and
                3 retouched portraits
              </td>

              <td>
                3–5 working days
              </td>

            </tr>

            <tr>

              <td>
                Executive Branding
              </td>

              <td>
                ₦100,000
              </td>

              <td>
                Up to 2 hours
              </td>

              <td>
                1 person, 3 outfits and
                6 retouched portraits
              </td>

              <td>
                5–7 working days
              </td>

            </tr>

            <tr>

              <td>
                Corporate Team Portraits
              </td>

              <td>
                ₦250,000
              </td>

              <td>
                Up to 4 hours
              </td>

              <td>
                Up to 10 employees,
                2 retouched portraits per person
              </td>

              <td>
                7–10 working days
              </td>

            </tr>

          </tbody>

        </table>

      </div>

      <p style={{ paddingTop: '15px' }}>
        If you’re simply updating your LinkedIn profile,
        I’d probably recommend the ₦50,000 package.
        But if you’re a founder preparing for a website
        launch, media interviews or a series of speaking
        engagements, the executive branding package gives
        us more room to create different types of portraits.
      </p>

      <p>
        For businesses with more than 10 employees,
        I can prepare a custom quote based on your
        headcount, location and the number of photographs
        required per person.
      </p>

      <p>
        Studio rental, makeup, external styling and
        applicable travel expenses are quoted separately.
      </p>

      <p>

        <strong>
          Best fit:
        </strong>

        {' '}

        Founders, business professionals, marketing teams
        and companies looking for natural, well-directed
        portraits with clearly defined photography costs
        and deliverables.

      </p>

      <ArticleCTA
        href="/photography/professional-headshots"
        label="Explore my professional headshot portfolio and packages"
      />


 

{/* ====================================
          02 / RANI TAHOUF
      ==================================== */}

<h2
  id="rani-tahouf"
  data-toc="Rani Tahouf"
>
  2. Rani Tahouf: Best for Executive Portraits and Personal Branding
</h2>

<p>
  What interests me about Rani’s work is its editorial approach to
  corporate photography, particularly portraits that show executives in
  their working environments rather than against conventional studio
  backgrounds.
</p>

<p>
  The{' '}
  <a
    href="https://ranitahouf.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    corporate photography portfolio
  </a>{' '}
  includes projects involving FBN Quest, Olaniwun Ajayi, Jim Ovia,
  Deloitte and Unilever’s 2024 AGM report.
</p>

<p>
  I’d consider Rani if you’re commissioning portraits for an annual
  report, a leadership announcement or an executive personal branding
  campaign.
</p>

<h3>
  Core Photography Services
</h3>

<ul>
  <li>
    Professional and corporate headshots
  </li>

  <li>
    Executive portraits and personal branding
  </li>

  <li>
    Corporate team photography
  </li>

  <li>
    Editorial and documentary photography
  </li>
</ul>

<p>
  <strong>
    Pricing:
  </strong>{' '}
  Request a tailored quote based on your portrait requirements, location
  and intended image usage.
</p>

<p>
  <strong>
    Best fit:
  </strong>{' '}
  Senior executives, professional services firms and corporate
  communications teams.
</p>

<p>
  <a
    href="https://ranitahouf.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Visit Rani Tahouf’s portfolio ↗
  </a>
</p>



 {/* ====================================
          03 / PURPLE CRIB STUDIOS
      ==================================== */}

<h2
  id="purple-crib-studios"
  data-toc="Purple Crib Studios"
>
  3. Purple Crib Studios: Best for Corporate Staff Headshots and Office-Based Photography
</h2>

<p>
  If you’ve ever tried getting an entire department into the same room for
  a meeting, you can probably appreciate the logistics of organising a
  company-wide photoshoot.
</p>

<p>
  Purple Crib Studios offers a practical solution by bringing the
  photography setup to your workplace. Its{' '}
  <a
    href="https://www.purplecrib.ng/corporate-headshots"
    target="_blank"
    rel="noopener noreferrer"
  >
    corporate headshot service page
  </a>{' '}
  specifies 10 to 15 minutes per employee, customised background colours
  and a delivery window of 48 to 72 hours.
</p>

<p>
From a marketing perspective, that makes it worth considering if you’re refreshing a company website, standardising employee portraits following a rebrand or photographing several new hires.

</p>

<h3>
  Core Photography Services
</h3>

<ul>
  <li>
    Corporate staff and leadership portraits
  </li>

  <li>
    Individual professional headshots
  </li>

  <li>
    Office-based photography
  </li>

  <li>
    LinkedIn profile photography
  </li>

  <li>
    Customised studio portraits
  </li>
</ul>

<p>
  <strong>
    Pricing:
  </strong>{' '}
Request a project-specific quote covering headcount, setup time, retouching and travel expenses.

</p>

<p>
  <strong>
    Best fit:
  </strong>{' '}
HR departments and marketing teams prioritising consistent staff portraits, efficient scheduling and quick delivery across multiple office locations.
</p>

<p>
  <a
    href="https://www.purplecrib.ng/corporate-headshots"
    target="_blank"
    rel="noopener noreferrer"
  >
    Explore Purple Crib Studios’ corporate headshots ↗
  </a>
</p>




{/* ====================================
          04 / POLAD MEDIA
      ==================================== */}

<h2
  id="polad-media"
  data-toc="Polad Media"
>
  4. Polad Media: Best for Brand-Consistent Headshots and Corporate Content Production
</h2>

<p>
  There’s something slightly amusing about a company leadership page where
  one executive has a professional studio portrait and another is using a
  cropped photograph from a wedding.
</p>

<p>
  If you’re looking to address that inconsistency, I’d consider Polad
  Media. Its photography service focuses on establishing a visual
  direction and maintaining it across individual and team portraits.
</p>

<p>
  According to its{' '}
  <a
    href="https://polad.media/services/headshot-photography/"
    target="_blank"
    rel="noopener noreferrer"
  >
    headshot photography service page
  </a>
  , sessions include three to five retouched images per person, digital
  and print-ready files, commercial usage rights and an advertised
  48-hour turnaround.
</p>

<h3>
  Core Photography Services
</h3>

<ul>
  <li>
    Professional and executive headshots
  </li>

  <li>
    Corporate leadership and team portraits
  </li>

  <li>
    Art-directed commercial photography
  </li>

  <li>
    Corporate video and content production
  </li>
</ul>

<p>
  <strong>
    Pricing:
  </strong>{' '}
  Request a tailored quote. If you’re commissioning photography and video
  together, I’d ask for an itemised production budget.
</p>

<p>
  <strong>
    Best fit:
  </strong>{' '}
  Marketing teams and businesses updating their corporate imagery as part
  of a website redesign, rebrand or wider communications project.
</p>

<p>
  <a
    href="https://polad.media/services/headshot-photography/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Explore Polad Media’s headshot photography services ↗
  </a>
</p>




{/* ====================================
          05 / NIMZ STUDIOS
      ==================================== */}

<h2
  id="nimz-studios"
  data-toc="Nimz Studios"
>
  5. Nimz Studios: Best for Executive Personal Branding and Leadership Visibility
</h2>

<p>
  If you’re a CEO who regularly speaks at conferences, gives media
  interviews and represents your business publicly, I’d argue that a
  single professional headshot probably isn’t enough.
</p>

<p>
  That’s where I’d consider Nimz Studios. Founded by Enimien Inegbedion,
  the studio specialises in executive portraiture, drawing on an
  advertising and editorial background that includes work with DDB and
  FCB Center Spread.
</p>

<p>
  What particularly interests me is its executive reels and motion
  portrait offering, which allows communications teams to explore both
  photography and video when developing a leader’s public profile.
</p>

<h3>
  Core Photography Services
</h3>

<ul>
  <li>
    Executive and leadership portraits
  </li>

  <li>
    CEO and founder personal branding
  </li>

  <li>
    Corporate portrait series
  </li>

  <li>
    Wardrobe and grooming preparation
  </li>

  <li>
    Executive reels and motion portraits
  </li>
</ul>

<p>
  <strong>
    Pricing:
  </strong>{' '}
  According to its{' '}
  <a
    href="https://nimzstudios.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    official website
  </a>
  , executive portrait sessions start at ₦1,200,000, with clients
  typically spending between ₦1,200,000 and ₦5,000,000, depending on the
  scope and usage requirements.
</p>

<p>
  <strong>
    Best fit:
  </strong>{' '}
  Senior executives and communications teams investing in a long-term
  leadership branding and media visibility strategy.
</p>

<p>
  <a
    href="https://nimzstudios.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Explore Nimz Studios’ executive portrait services ↗
  </a>
</p>


   
{/* ====================================
          PHOTOGRAPHER EVALUATION
      ==================================== */}

<h2 data-toc="How to choose a headshot photographer">
  How to Choose the Right Professional Headshot Photographer in Lagos
</h2>

<p>
  Now that you’ve seen what each photographer offers, I’d resist the
  temptation to choose purely on the strength of their portfolio. A
  beautiful executive portrait tells you relatively little about how
  efficiently someone can photograph an entire department.
</p>

<p>
  Here’s what I’d clarify before making a booking:
</p>

<div style={{ overflowX: 'auto' }}>
  <table>
    <thead>
      <tr>
        <th>
          What to evaluate
        </th>
        <th>
          Questions worth asking
        </th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td>
          <strong>
            Portrait experience
          </strong>
        </td>
        <td>
          Have you handled assignments of a similar size?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Photography setup
          </strong>
        </td>
        <td>
          Can you photograph our team at the office?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Creative direction
          </strong>
        </td>
        <td>
          How will you maintain consistency across portraits?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Deliverables
          </strong>
        </td>
        <td>
          How many edited images will each person receive?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Usage rights
          </strong>
        </td>
        <td>
          Where can we publish the photographs?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Total cost
          </strong>
        </td>
        <td>
          Are travel, setup and retouching included?
        </td>
      </tr>
    </tbody>
  </table>
</div>

<p style={{ paddingTop: '15px' }}>
  Give each photographer the same brief when requesting quotes. It makes
  comparing proposals considerably easier.
</p>

<p>
  For a breakdown of typical packages and production expenses, see my
  guide to{' '}
  <a
    href="/journal/professional-headshots-cost-lagos"
    target="_blank"
    rel="noopener noreferrer"
  >
    professional headshot pricing in Lagos
  </a>
  .
</p>



      {/* ====================================
          ARTICLE STRUCTURED DATA
      ==================================== */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(
            /</g,
            '\\u003c'
          ),
        }}
      />

    </PostLayout>
  );
}