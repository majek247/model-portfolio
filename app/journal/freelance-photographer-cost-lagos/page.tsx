import type { Metadata } from 'next';
import PostLayout from '@/components/PostLayout';
import { ArticleCTA } from '@/components/journal/Editorial';


// ============================================
// ARTICLE CONFIGURATION
// ============================================

const TITLE =
  'How Much Does a Freelance Photographer Charge in Lagos in 2027?';

const DESCRIPTION =
  'Compare freelance photography prices in Lagos for fashion, product photography, professional headshots and commercial campaigns. Explore published photographer rates, production costs and practical budgeting examples.';

const DATE = '2026-12-09';

const UPDATED = '2026-12-11';

const HERO =
  '/images/photography/latestmjhero.png';

const URL =
  '/journal/freelance-photographer-cost-lagos';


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
    modifiedTime: UPDATED,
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

  dateModified: UPDATED,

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
  If you’re planning a photoshoot in Lagos and have absolutely no idea how
  much to budget for it, this guide is for you.
</p>

<p>
  I’ve looked through published rates from several photographers and
  studios in Lagos, covering everything from individual headshots to
  full-day commercial campaigns. I’ll share what they charge, what their
  packages include and the additional costs you might need to account for.
</p>

<p>
  And since I’m a photographer myself, I’ll also share my own rates so you
  can see how they compare.
</p>


      {/* ====================================
          01 / MARKET PRICING OVERVIEW
      ==================================== */}

      <h2
        id="photography-prices-lagos"
        data-toc="Photography prices in Lagos"
      >
        How Much Does a Freelance Photographer
        Charge in Lagos?
      </h2>

    <p>
Depending on who you approach and what you’re looking to photograph, you could spend anywhere from ₦12,000 on a simple headshot session to over ₦1 million on an executive branding commission.
      </p>

      <p>
To give you something a little more useful to work with, I’ve pulled together some published rates from photographers and studios across Lagos. You can also follow the links to explore their packages in more detail.
      </p>

      <div style={{ overflowX: 'auto' }}>

        <table>

          <thead>

            <tr>
              <th>Photography service</th>
              <th>Advertised price</th>
              <th>Provider</th>
            </tr>

          </thead>

          <tbody>

            <tr>

              <td>
                Entry-level professional headshots
              </td>

              <td>
                ₦12,000–₦25,000
              </td>

              <td>

                <a
                  href="https://www.elitestudio.ng/headshot-photographer-lagos-nigeria/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Elite Studio Nigeria
                </a>

              </td>

            </tr>

            <tr>

              <td>
                Individual portrait session
              </td>

              <td>
                From ₦44,000
              </td>

              <td>

                <a
                  href="https://www.thephotogiraffe.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Photogiraffe
                </a>

              </td>

            </tr>

            <tr>

              <td>
                Professional and executive portraits
              </td>

              <td>
                ₦80,000–₦185,000
              </td>

              <td>

                <a
                  href="https://corporateheadshotafrica.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Corporate Headshot Africa
                </a>

              </td>

            </tr>

        

            <tr>

              <td>
                E-commerce product photography
              </td>

              <td>
                ₦5,000 per image
              </td>

              <td>

                <a
                  href="https://www.chromaviistudios.com/packages"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chroma VII Studios
                </a>

              </td>

            </tr>

            <tr>

              <td>
                Product photography package
              </td>

              <td>
                ₦120,000
              </td>

              <td>

                <a
                  href="https://isabi.com.ng/packs/product-photos"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  iSabi
                </a>

              </td>

            </tr>

            <tr>

              <td>
                Commercial product imagery
              </td>

              <td>
                ₦35,000–₦150,000 per image
              </td>

              <td>

                <a
                  href="https://www.belvaphilips.com/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  BelvaPhilips Imagery
                </a>

              </td>

            </tr>

         

            <tr>

              <td>
                Premium executive branding
              </td>

              <td>
                From ₦1,200,000
              </td>

              <td>

                <a
                  href="https://nimzstudios.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Nimz Studios
                </a>

              </td>

            </tr>

          </tbody>

        </table>

      </div>

      <p style={{ paddingTop: '15px' }}>

        <em>
These rates were reviewed on 11 December 2026 and should serve as a starting point for your 2027 budget. Check with each photographer for their latest prices and package inclusions.
        </em>

      </p>

      <p>
As you can see, there’s quite a bit of variation, even among photographers offering similar services. So, I’ll break these costs down by photography type to give you a better idea of what you might actually need to spend.
      </p>



      {/* ====================================
          02 / PRICES BY PHOTOGRAPHY SERVICE
      ==================================== */}

      <h2
        id="photography-cost-by-service"
        data-toc="Costs by photography service"
      >
        How Much Does Photography Cost in Lagos
        by Type of Shoot?
      </h2>

      <p>
        Now, I don’t know whether you’re reading this
        because you need a new LinkedIn photograph,
        you’re launching a clothing collection or
        your marketing team needs imagery for its
        next campaign.
      </p>

      <p>
        So, I’ve broken down the costs by photography
        service, with a few observations on where
        I’d spend the money and where I think you
        could save some.
      </p>


      {/* ====================================
          01 / PROFESSIONAL HEADSHOTS
      ==================================== */}

      <div className="jpc-category">

        <span className="jpc-eyebrow">
          01 / Portrait photography
        </span>

        <h3
  id="headshot-photography-cost"
  data-toc="professional headshots"
>
          Professional Headshots and Corporate Photography
        </h3>

        <p>
          If all you need is a decent photograph for
          LinkedIn, I wouldn’t necessarily encourage
          you to spend ₦150,000 on a portrait session.
          There are considerably cheaper options
          available in Lagos.
        </p>

        <p>
          Here’s how three different providers price
          their portrait services:
        </p>


        <div className="jpc-grid jpc-grid-three">

          {/* BASIC HEADSHOTS */}

          <div className="jpc-card">

            <span className="jpc-card-label">
              Basic headshots
            </span>

            <div className="jpc-price">
              ₦12k–25k
            </div>

            <a
              className="jpc-provider"
              href="https://www.elitestudio.ng/headshot-photographer-lagos-nigeria/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Elite Studio Nigeria ↗
            </a>

            <div className="jpc-card-rule" />

            <span className="jpc-card-detail">
              Entry package
            </span>

            <ul>
              <li>30-minute session</li>
              <li>1 outfit</li>
              <li>3 retouched images</li>
            </ul>

            <div className="jpc-card-footer">
              LinkedIn and individual profiles
            </div>

          </div>


          {/* MUIZ THOMAS — PROFESSIONAL PORTRAITS */}

          <div className="jpc-card">

            <span className="jpc-card-label">
              Professional portraits
            </span>

            <div className="jpc-price">
              ₦50k–250k
            </div>

            <a
              className="jpc-provider"
              href="/photography/professional-headshots"
              target="_blank"
              rel="noopener noreferrer"
            >
              Muiz Thomas ↗
            </a>

            <div className="jpc-card-rule" />

            <span className="jpc-card-detail">
              My portrait packages
            </span>

            <ul>
              <li>45-minute to 2-hour sessions</li>
              <li>2–3 outfit changes</li>
              <li>3–6 retouched portraits</li>
            </ul>

            <div className="jpc-card-footer">
              Professionals, founders and business executives
            </div>

          </div>


          {/* EXECUTIVE BRANDING */}

          <div className="jpc-card">

            <span className="jpc-card-label">
              Executive branding
            </span>

            <div className="jpc-price">
              ₦1.2m+
            </div>

            <a
              className="jpc-provider"
              href="https://nimzstudios.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Nimz Studios ↗
            </a>

            <div className="jpc-card-rule" />

            <span className="jpc-card-detail">
              Premium commissions
            </span>

            <ul>
              <li>Executive portraiture</li>
              <li>Leadership branding</li>
              <li>Project-specific deliverables</li>
            </ul>

            <div className="jpc-card-footer">
              CEOs and public-facing executives
            </div>

          </div>

        </div>

        <p className="jpc-source-note">
          Published provider rates reviewed in December
          2026. Confirm current prices and inclusions
          before booking.
        </p>


        <p>
    Looking at those three price points, I’d base your decision on how much use you expect to get out of the photographs. If you only need one good LinkedIn headshot, the ₦12,000–₦25,000 option might be perfectly adequate. If you’re building a personal brand and need more variety in outfits, expressions and compositions, I’d budget closer to ₦50,000–₦100,000.
     
        </p>


        
 <p>
  For more options at different price points, see my shortlist of{' '}
  <a href="/journal/best-headshot-photographers-lagos" target="_blank" rel="noopener noreferrer">
    five professional headshot photographers in Lagos
  </a>
  .
</p>
      </div>




      {/* ====================================
          02 / FASHION PHOTOGRAPHY
      ==================================== */}

      <div className="jpc-category">

        <span className="jpc-eyebrow">
          02 / Fashion photography
        </span>

        <h3
  id="fashion-photography-cost"
  data-toc="fashion photography"
>
          Fashion Photography and Collection Lookbooks
        </h3>

   

   <p>
  When a designer approaches me for a fashion shoot, I’ll usually ask how
  many looks they’re launching and whether they need photographs for their
  online store, a campaign or both.
</p>

<p>
  If you have eight looks and need two photographs of each, for instance,
  I’d budget for a half-day lookbook shoot. If you also want creative
  campaign imagery, multiple locations and different lighting setups,
  you’ll probably need a bigger photography budget.
</p>

<p>
  Here are a few price points worth considering:
</p>

        <div className="jpc-grid jpc-grid-three">

          {/* SHOOTING RANGE MEDIA */}

          <div className="jpc-card">

            <span className="jpc-card-label">
              Fashion and lifestyle
            </span>

            <div className="jpc-price">
              ₦150k
            </div>

            <a
              className="jpc-provider"
              href="https://shootingrangemedia.com/booking.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Shooting Range Media ↗
            </a>

            <div className="jpc-card-rule" />

            <span className="jpc-card-detail">
              Published package
            </span>

            <ul>
              <li>1 outfit</li>
              <li>6 edited photographs</li>
              <li>Fashion and lifestyle imagery</li>
            </ul>

            <div className="jpc-card-footer">
              Individual fashion portraits and
              lifestyle content
            </div>

          </div>


          {/* MUIZ THOMAS */}

          <div className="jpc-card">

            <span className="jpc-card-label">
              Lookbooks and fashion campaigns
            </span>

            <div className="jpc-price">
              ₦85k–280k
            </div>

            <a
              className="jpc-provider"
              href="/photography/fashion-editorial#services"
              target="_blank"
              rel="noopener noreferrer"
            >
              Muiz Thomas ↗
            </a>

            <div className="jpc-card-rule" />

            <span className="jpc-card-detail">
              My fashion photography packages
            </span>

     <ul>
  <li>4–12 fashion looks</li>
  <li>8–30 professionally retouched images</li>
  <li>2–8 hours of shoot time</li>
  <li>Model and posing direction</li>
  <li>Creative direction on selected packages</li>
</ul>

            <div className="jpc-card-footer">
              Independent designers, clothing brands
              and seasonal collection launches
            </div>

          </div>


          {/* LARGER COMMERCIAL CAMPAIGNS */}

          <div className="jpc-card">

            <span className="jpc-card-label">
              Larger commercial campaigns
            </span>

            <div className="jpc-price">
              ₦250k–500k+
            </div>

            <span className="jpc-estimate-label">
              Suggested photography budget
            </span>

            <div className="jpc-card-rule" />

            <span className="jpc-card-detail">
              Potential creative requirements
            </span>

            <ul>
              <li>Campaign concept development</li>
              <li>Multiple creative setups</li>
              <li>More extensive shot lists</li>
              <li>Specialist lighting requirements</li>
              <li>Advertising and editorial imagery</li>
            </ul>

            <div className="jpc-card-footer">
              Established fashion brands and more
              involved advertising campaigns
            </div>

          </div>

        </div>


        <p className="jpc-source-note">
          Provider prices reflect published packages
          reviewed in December 2026. The larger campaign
          budget is my suggested planning allowance,
          not a confirmed supplier quote. Studio hire,
          models, makeup, styling and other production
          expenses may be charged separately.
        </p>


        <p>
          If you’re still deciding who to approach,
          I’ve also shortlisted{' '}

          <a
            href="/journal/best-fashion-photographers-lagos"
            target="_blank"
            rel="noopener noreferrer"
          >
            five fashion photographers in Lagos for
            designers and clothing brands
          </a>

          , comparing their portfolios, creative
          approaches and available pricing.
        </p>

      </div>





      {/* ====================================
          03 / PRODUCT PHOTOGRAPHY
      ==================================== */}

      <div className="jpc-category">

        <span className="jpc-eyebrow">
          03 / Product photography
        </span>

        <h3
  id="product-photography-cost"
  data-toc="product photography"
>
          Product Photography for E-Commerce
          and Consumer Brands
        </h3>

 
<p>
  Coming from an advertising background, I tend to think about{' '}
  <a
    href="/photography/product-photography"
    target="_blank"
    rel="noopener noreferrer"
  >
    product photography
  </a>{' '}
  in terms of where the marketing budget needs to work hardest. I wouldn’t
  necessarily spend ₦75,000 photographing every product in a collection,
  particularly if some of those images are only going to appear on
  individual product pages.
</p>
<p>
  I’d reserve more of the creative budget for the products you’re actively
  promoting and keep the rest of the photography relatively straightforward.
</p>

<p>
  The published rates below should give you an idea of how much to allocate
  to each:
</p>


        <div className="jpc-table-wrap">

          <table>

            <thead>

              <tr>
                <th>Provider</th>
                <th>Advertised fee</th>
                <th>Photography type</th>
              </tr>

            </thead>

            <tbody>

              <tr>

                <td>
                  <a
                    href="https://www.chromaviistudios.com/packages"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chroma VII Studios
                  </a>
                </td>

                <td>
                  <strong>₦5,000</strong> per image
                </td>

                <td>
                  E-commerce photography.
                  Minimum 10 products.
                </td>

              </tr>


              <tr>

                <td>
                  <a
                    href="https://isabi.com.ng/packs/product-photos"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    iSabi
                  </a>
                </td>

                <td>
                  <strong>₦120,000</strong> per package
                </td>

                <td>
                  Up to 20 products with
                  additional styled imagery
                </td>

              </tr>


              <tr>

                <td>
                  <a
                    href="https://www.belvaphilips.com/pricing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    BelvaPhilips Imagery
                  </a>
                </td>

                <td>
                  <strong>₦35,000</strong> per image
                </td>

                <td>
                  White-background product imagery
                </td>

              </tr>



                      {/* MUIZ THOMAS — PRODUCT PHOTOGRAPHY */}

              <tr>

                <td>
                  <a
                    href="/photography/product-photography#services"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Muiz Thomas
                  </a>
                </td>

                <td>
                  <strong>₦60,000–₦320,000</strong> per package
                </td>

                <td>
                  E-commerce catalogue photography for up to
                  20 products, styled product imagery and
                  creative advertising campaigns.
                </td>

              </tr>

            </tbody>

          </table>

        </div>


        <p>
          For help narrowing down your options,
          I’ve also shortlisted{' '}

          <a
            href="/journal/best-product-photographers-lagos"
            target="_blank"
            rel="noopener noreferrer"
          >
            five product photographers in Lagos for
            e-commerce and consumer brands
          </a>

          , comparing their portfolios, creative
          specialisations and pricing.
        </p>


      </div>


      {/* ====================================
          04 / EVENT PHOTOGRAPHY
      ==================================== */}

      <div className="jpc-category">

        <span className="jpc-eyebrow">
          04 / Event photography
        </span>

        <h3
  id="event-photography-cost"
  data-toc="event photography"
>
          Event and Corporate Documentary Photography
        </h3>

<p>
  If you’re putting together a budget for a corporate event in Lagos, I’d
  set aside at least ₦150,000 for photography based on the published
  packages I’ve come across. Of course, a small networking event and a
  two-day industry conference will have very different photography
  requirements.
</p>

<p>
  Here are two examples of what photographers in Lagos charge for event
  coverage.
</p>


        <div className="jpc-grid jpc-grid-two">

          {/* CORPORATE EVENTS */}

          <div className="jpc-card">

            <span className="jpc-card-label">
              Event and community coverage
            </span>

            <div className="jpc-price jpc-price-large">
              ₦150k+
            </div>

            <a
              className="jpc-provider"
              href="https://www.thephotogiraffe.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Photogiraffe ↗
            </a>

            <div className="jpc-card-rule" />

            <ul>
              <li>Up to four hours of coverage</li>
              <li>Edited highlights gallery</li>
              <li>Behind-the-scenes video clips</li>
            </ul>

          </div>


          {/* WEDDINGS */}

          <div className="jpc-card">

            <span className="jpc-card-label">
              Extended wedding coverage
            </span>

            <div className="jpc-price jpc-price-large">
              ₦450k–1.5m
            </div>

            <a
              className="jpc-provider"
              href="https://www.lbstudios.com.ng/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LB Studios ↗
            </a>

            <div className="jpc-card-rule" />

            <ul>
              <li>One-day photography packages</li>
              <li>Extended two-day coverage</li>
              <li>Different package options</li>
            </ul>

          </div>

        </div>

        <p className="jpc-source-note">
          Published package prices. Wedding and
          corporate event coverage are different
          services, so these figures should not
          be treated as directly comparable quotes.
        </p>

        <p>
      For a relatively straightforward corporate event lasting three to four hours, I’d use the ₦150,000 package above as a starting point when putting together a budget. If you need full-day coverage, multiple photographers or a selection of edited images delivered on the day, I’d allow a little more.
        </p>

      </div>



      {/* ====================================
          03 / WHAT AFFECTS PHOTOGRAPHY PRICES
      ==================================== */}

      <h2
        id="photography-cost-factors"
        data-toc="What affects photography costs"
      >
        Why Do Some Photographers in Lagos
        Charge More Than Others?
      </h2>

   
   <p>
  If there’s one thing I’d encourage you to do when comparing photography
  quotes, it’s to ask each photographer to break down their fee. You might
  find that the more expensive photographer includes services you’d
  otherwise have to organise and pay for separately.
</p>

<p>
  There are five areas in particular where I’d want a bit more clarity
  before committing to a booking.
</p>


      <div className="jpf-factors">


        {/* 01 / SPECIALIST EXPERIENCE */}

        <div className="jpf-factor">

          <div className="jpf-factor-index">

            <span>01</span>

            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 4H10L8 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4z" />
              <circle cx="12" cy="13" r="3" />
            </svg>

          </div>


          <div className="jpf-factor-content">

            <h3>
              Specialist Experience
            </h3>

          <p>
  I wouldn’t necessarily pay a premium for a well-known photographer if all
  I needed was straightforward catalogue imagery. But if I were launching a
  new jewellery collection with a sizeable advertising budget behind it,
  I’d be more particular about who I hired.
</p>

<p>
  A photographer with relevant specialist experience could save you money
  on unnecessary revisions, additional studio time and reshoots.
</p>

<div className="jpf-check">
  <span className="jpf-check-label">
    What I’d check
  </span>

  <p>
Have they successfully delivered projects of similar complexity, particularly those involving challenging materials, lighting or creative requirements?
 
  </p>
</div>
          </div>

        </div>


        {/* 02 / CREATIVE DIRECTION */}

        <div className="jpf-factor">

          <div className="jpf-factor-index">

            <span>02</span>

            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12 2 10 5-10 5L2 7z" />
              <path d="m2 12 10 5 10-5" />
              <path d="m2 17 10 5 10-5" />
            </svg>

          </div>


          <div className="jpf-factor-content">

            <h3>
              Creative Direction and Preparation
            </h3>

     <p>
  When a brand approaches me with a finished moodboard, a confirmed location
  and a shot list, there’s relatively little creative preparation I need to
  do. My job is to execute the brief.
</p>

<p>
  But if I’m also responsible for developing the concept, sourcing
  visual references and deciding how the products should be presented,
  that’s additional work I need to account for in my quote.
</p>

<p>
  If you have an in-house creative team, I’d establish how much of that
  preparation they can handle before commissioning a photographer.
</p>

<div className="jpf-check">
  <span className="jpf-check-label">
    What I’d check
  </span>

  <p>
 Which creative responsibilities can my team handle internally, and which am I paying the photographer to take on as part of production?
  
  </p>
</div>

          </div>

        </div>


{/* 03 / RETOUCHING */}

<div className="jpf-factor">
  <div className="jpf-factor-index">
    <span>03</span>
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  </div>

  <div className="jpf-factor-content">
    <h3>
      Finished Images and Retouching
    </h3>

    <p>
      When pricing my photography packages, I account for the time I’ll
      spend editing each photograph as well as the time on set. And not
      every image requires the same amount of work.
    </p>

    <p>
      That’s partly why photographers limit the number of finished images
      included in their packages and charge separately for additional edits.
    </p>

    <p>
      Take{' '}
      <a
        href="https://www.chromaviistudios.com/packages"
        target="_blank"
        rel="noopener noreferrer"
      >
        Chroma VII Studios
      </a>
      , which lists additional retouched photographs at ₦18,000 each.
    </p>

    {/* [Retouching cost visual] */}

    <div className="jpf-calculation">
      <div className="jpf-calculation-heading">
        Additional retouching costs
      </div>

      <div className="jpf-calculation-grid">
        <div>
          <span className="jpf-calc-label">
            Additional images
          </span>
          <strong>5</strong>
        </div>

        <span className="jpf-calc-symbol">
          ×
        </span>

        <div>
          <span className="jpf-calc-label">
            Price per image
          </span>
          <strong>₦18k</strong>
        </div>

        <span className="jpf-calc-symbol">
          =
        </span>

        <div className="jpf-calc-result">
          <span className="jpf-calc-label">
            Additional cost
          </span>
          <strong>₦90k</strong>
        </div>
      </div>

      <p className="jpf-calculation-note">
        Illustrative calculation using the provider’s advertised additional
        retouching rate. Confirm applicability to your photography package.
      </p>
    </div>

    <p>
      If you’re comparing photographers, I’d establish both the number of
      images included and the level of retouching covered by their fee.
    </p>
  </div>
</div>


{/* 04 / COMMERCIAL USAGE */}

<div className="jpf-factor">
  <div className="jpf-factor-index">
    <span>04</span>
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8" />
      <path d="M8 17h8" />
    </svg>
  </div>

  <div className="jpf-factor-content">
    <h3>
      Commercial Usage and Licensing
    </h3>

    <p>
      As both a photographer and a model, I’m particularly conscious of where
      campaign images end up. A clothing brand might initially commission
      photographs for its website, then decide to use those same images
      across paid advertising, retail displays and billboards.
    </p>

    <p>
      Depending on the original agreement, that could involve additional
      licensing and talent fees.
    </p>

    <p>
      If you already have a media plan for your campaign, I’d share it with
      the photographer before requesting a quote. It’s easier to budget for
      commercial usage upfront than renegotiate permissions every time you
      want to use the images somewhere new.
    </p>

    <div className="jpf-usage">
      <span className="jpf-check-label">
        Usage to establish before booking
      </span>

      <div className="jpf-usage-tags">
        <span>Website</span>
        <span>Organic social media</span>
        <span>Paid advertising</span>
        <span>Print publications</span>
        <span>Product packaging</span>
        <span>Outdoor advertising</span>
      </div>

      <p>
        Confirm whether your photography and talent fees cover every
        marketing channel you intend to use throughout the campaign.
      </p>
    </div>
  </div>
</div>


{/* 05 / DELIVERY */}

<div className="jpf-factor">
  <div className="jpf-factor-index">
    <span>05</span>
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  </div>

  <div className="jpf-factor-content">
    <h3>
      Delivery Deadlines
    </h3>

    <p>
      If you’re working with a tight photography budget, one of the simplest
      ways to avoid additional costs is to book early enough. There’s little
      sense in paying an express editing fee when an earlier shoot date
      would have given the photographer enough time to deliver.
    </p>

    <p>
      For context, my own photography packages have delivery times ranging
      from three to ten working days, depending on the type of shoot and the
      number of images involved.
    </p>

    <div className="jpf-check">
      <span className="jpf-check-label">
        What I’d check
      </span>

      <p>
        Can I schedule the shoot early enough to accommodate the
        photographer’s standard turnaround without incurring additional
        delivery fees?
      </p>
    </div>
  </div>
</div>



      
      </div>


    

    
      {/* ====================================
          04 / ADDITIONAL PRODUCTION COSTS
      ==================================== */}

      <h2
        id="additional-photography-costs"
        data-toc="Additional production costs"
      >
        What Additional Costs Should You
        Budget for When Hiring a Photographer?
      </h2>

      <p>
        When a clothing brand tells me they have
        ₦300,000 to spend on a photoshoot, one of
        the first things I want to establish is
        whether that’s the photography budget
        or the budget for the entire production.
      </p>

      <p>
   Take my{' '}
<a
  href="/photography/fashion-editorial#services"
  target="_blank"
  rel="noopener noreferrer"
>
  ₦150,000 Collection Lookbook package
</a>
, for instance. Once you factor
        in studio hire, a model, makeup and
        styling, you could easily be looking
        at a production budget of twice that
        amount or more.
      </p>

      <p>
        Here’s what I’d account for before
        committing to a photography package.
      </p>


      {/* ====================================
          STUDIO HIRE
      ==================================== */}

      <div className="jpe-section">

        <div className="jpe-section-heading">

          <span className="jpe-eyebrow">
            01 / Location
          </span>

          <h3>
            Photography Studio Hire in Lagos
          </h3>

        </div>

        <p>
          I wouldn’t book a studio purely because
          it looks good on Instagram. If we’re
          photographing eight outfits against
          a plain backdrop, there’s little point
          spending ₦100,000 an hour on a beautifully
          furnished interior that won’t even
          appear in the photographs.
        </p>

        <p>
          According to{' '}

          <a
            href="https://bookmyset.com/blog/photo-studio-rental-cost-lagos"
            target="_blank"
            rel="noopener noreferrer"
          >
            BookMySet’s 2026 Lagos studio rental guide
          </a>

          , basic photography spaces may start
          at around ₦8,000 per hour. The cost
          increases considerably if you need
          more elaborate interiors, equipment
          or specialist facilities.
        </p>

        <p>
          To put that into perspective, here’s
          what four hours in three different
          Lagos studios could cost.
        </p>


        {/* STUDIO PRICE COMPARISON */}

        <div className="jpe-studio-comparison">

          <div className="jpe-comparison-header">

            <div>

              <span className="jpe-eyebrow">
                Studio rental comparison
              </span>

              <h4>
                How much does four hours cost?
              </h4>

            </div>

            <span className="jpe-comparison-unit">
              4-hour booking
            </span>

          </div>


          {/* SYMBIOSES PLACE */}

          <div className="jpe-studio-row">

            <div className="jpe-studio-details">

              <div>

                <a
                  className="jpe-studio-name"
                  href="https://www.symbioses.com.ng/creative-studio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Symbioses Place ↗
                </a>

                <span className="jpe-hourly-rate">
                  ₦20,000 per hour
                </span>

              </div>

              <strong className="jpe-studio-price">
                ₦80k
              </strong>

            </div>

            <div
              className="jpe-bar-track"
              aria-hidden="true"
            >

              <div
                className="jpe-bar-fill"
                style={{ width: '10%' }}
              />

            </div>

          </div>


          {/* THE POD BY LUX */}

          <div className="jpe-studio-row">

            <div className="jpe-studio-details">

              <div>

                <a
                  className="jpe-studio-name"
                  href="https://thepodbylux.com/booking/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  The Pod by Lux ↗
                </a>

            <span className="jpe-hourly-rate">
  From ₦40,000 per hour
</span>

              </div>

        <strong className="jpe-studio-price">
  ₦160k+
</strong>
            </div>

            <div
              className="jpe-bar-track"
              aria-hidden="true"
            >

              <div
                className="jpe-bar-fill"
                style={{ width: '13.33%' }}
              />

            </div>

          </div>


          {/* THE SOCIAL ATELIER */}

          <div className="jpe-studio-row">

            <div className="jpe-studio-details">

              <div>

                <a
                  className="jpe-studio-name"
                  href="https://thesocialatelierng.com/spaces"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  The Social Atelier ↗
                </a>

                <span className="jpe-hourly-rate">
                  ₦50,000–₦150,000 per hour
                </span>

              </div>

              <strong className="jpe-studio-price">
                ₦200k–600k
              </strong>

            </div>

            <div
              className="jpe-bar-track"
              aria-hidden="true"
            >

              <div
                className="jpe-bar-range"
                style={{ width: '100%' }}
              />

              <div
                className="jpe-bar-fill jpe-bar-minimum"
                style={{ width: '33.33%' }}
              />

            </div>

          </div>


          <div className="jpe-bar-axis" aria-hidden="true">

            <span>₦0</span>
            <span>₦150k</span>
            <span>₦300k</span>
            <span>₦450k</span>
            <span>₦600k</span>

          </div>

        </div>


        <p>
          Even with my ₦150,000 half-day lookbook
          package, your combined photography and
          studio costs could start at ₦210,000
          using the first studio above.
          And we haven’t hired a model yet.
        </p>


      </div>


   {/* ====================================
          MODELS, STYLING AND MAKEUP
      ==================================== */}

<div className="jpe-section">
  <div className="jpe-section-heading">
    <span className="jpe-eyebrow">
      02 / Talent and creative team
    </span>

    <h3>
      Models, Styling and Makeup
    </h3>
  </div>

  <p>
    One of the advantages of being both a photographer and a model is that I
    get to appreciate what each member of a creative team brings to a shoot.
    A good stylist, for instance, can spot an awkwardly fitted garment before
    we spend 20 minutes photographing it. An experienced model might need
    considerably less direction between looks.
  </p>

  <p>
    But that doesn’t mean I’d recommend hiring an extensive creative team
    for every collection.
  </p>


<p>
  For budgeting purposes, I’d initially allocate around
  ₦100,000 for a model on a half-day commercial shoot.
  That’s a planning allowance rather than a fixed industry
  rate, as experience, agency fees and commercial usage
  rights can all affect the final quote.
</p>

{/* TALENT BUDGET VISUAL */}

<div className="jpe-talent-card">

  <div className="jpe-talent-main">

    <div>

      <span className="jpe-eyebrow">
        Illustrative modelling budget
      </span>

      <div className="jpe-talent-price">
        ₦100,000
      </div>

      <p className="jpe-talent-description">
        Half-day commercial modelling session
      </p>

    </div>

    <svg
      width="44"
      height="44"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </svg>

  </div>

  <div className="jpe-talent-source">

    <span>
      One model
    </span>

    <span>
      Up to 4 hours
    </span>

  </div>

  <div className="jpe-talent-grid">

    <div className="jpe-talent-item">

      <svg
        width="27"
        height="27"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
      </svg>

      <strong>
        Models
      </strong>

      <span>
        Session fees and commercial usage
      </span>

    </div>

    <div className="jpe-talent-item">

      <svg
        width="27"
        height="27"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m8 3-5 4 3 5 3-2v11h6V10l3 2 3-5-5-4" />
        <path d="M8 3a4 4 0 0 0 8 0" />
      </svg>

      <strong>
        Wardrobe styling
      </strong>

      <span>
        Garment preparation and on-set styling.
        Budget separately.
      </span>

    </div>

    <div className="jpe-talent-item">

      <svg
        width="27"
        height="27"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m14 6 4 4" />
        <path d="m11 9 8-8 4 4-8 8" />
        <path d="M11 9c-3-1-6 1-6 4 0 3-2 4-4 5 5 2 10 0 12-3 1-2 0-4-2-6z" />
      </svg>

      <strong>
        Hair and makeup
      </strong>

      <span>
        Initial looks and on-set touch-ups.
        Budget separately.
      </span>

    </div>

  </div>

  <p className="jpe-source-note">
    Illustrative planning allowance, not a confirmed supplier
    quote or market average. Styling, makeup, agency fees
    and additional commercial usage rights may incur
    separate charges.
  </p>

</div>

</div>


      {/* ====================================
          OTHER PRODUCTION EXPENSES
      ==================================== */}

      <div className="jpe-section">

        <div className="jpe-section-heading">

          <span className="jpe-eyebrow">
            03 / The remaining expenses
          </span>

          <h3>
            Other Production Expenses Worth
            Accounting For
          </h3>

        </div>

        <p>
          There are a few other expenses I’d
          want to establish before approving
          a production budget. Not all of them
          will apply to your shoot, but it’s
          worth knowing which ones are already
          covered in the photographer’s fee.
        </p>


        <div className="jpe-expense-grid">


          {/* PROPS AND SET DESIGN */}

          <div className="jpe-expense-card">

            <svg
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12 3 9 5-9 5-9-5z" />
              <path d="M3 8v9l9 5 9-5V8" />
              <path d="M12 13v9" />
            </svg>

            <h4>
              Props and set design
            </h4>

            <p>
              Ingredients for food photography,
              custom surfaces, furniture,
              backgrounds and other materials
              needed to create your campaign.
            </p>

            <span>
              Check who sources and pays for props.
            </span>

          </div>


          {/* EQUIPMENT AND CREW */}

          <div className="jpe-expense-card">

            <svg
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18h6" />
              <path d="M10 22h4" />
              <path d="M8 14a7 7 0 1 1 8 0l-1 2H9z" />
            </svg>

            <h4>
              Equipment and crew
            </h4>

            <p>
              Specialist lenses, additional
              lighting, photography assistants
              and other crew members needed
              for more involved productions.
            </p>

            <span>
              Check what equipment and crew are included.
            </span>

          </div>


          {/* TRANSPORT AND LOGISTICS */}

          <div className="jpe-expense-card">

            <svg
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 5h12v12H3z" />
              <path d="M15 9h4l3 4v4h-7" />
              <circle cx="7" cy="18" r="2" />
              <circle cx="18" cy="18" r="2" />
            </svg>

            <h4>
              Transport and logistics
            </h4>

            <p>
              Moving equipment, products and
              crew between locations, as well
              as collection and return of
              products after a studio shoot.
            </p>

            <span>
              Check whether transport is part of the quote.
            </span>

          </div>


          {/* LOCATION PERMISSIONS */}

          <div className="jpe-expense-card">

            <svg
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>

            <h4>
              Location permissions
            </h4>

            <p>
              Access fees for private properties,
              commercial buildings, hotels
              and other locations where
              photography requires permission.
            </p>

            <span>
              Check who arranges access before shoot day.
            </span>

          </div>


          {/* OVERTIME AND EDITING */}

          <div className="jpe-expense-card">

            <svg
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l4 2" />
            </svg>

            <h4>
              Overtime and additional editing
            </h4>

            <p>
              Additional shooting hours,
              extra retouched photographs,
              revisions outside the agreed scope
              and express image delivery.
            </p>

            <span>
              Agree on additional rates before booking.
            </span>

          </div>


          {/* LICENSING AND TAXES */}

          <div className="jpe-expense-card">

            <svg
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
              <path d="M8 13h8" />
              <path d="M8 17h8" />
            </svg>

            <h4>
              Licensing and applicable taxes
            </h4>

            <p>
              Extended commercial usage rights,
              talent licensing and any applicable
              taxes or invoicing costs not
              included in the initial quote.
            </p>

            <span>
              Confirm the total amount payable.
            </span>

          </div>


        </div>

      </div>


  
      {/* ====================================
          05 / COMPARING PHOTOGRAPHY QUOTES
      ==================================== */}

      <h2
        id="compare-photographer-quotes"
        data-toc="How to compare photography quotes"
      >
        How to Compare Freelance Photographer
        Quotes Without Overpaying
      </h2>

    

<p>
  Having spent some time looking through photography packages in Lagos, what
  strikes me is how differently photographers put their offers together.
  Some include studio hire and creative preparation, while others charge for
  those separately.
</p>

<p>
  So, rather than compare advertised prices, I’d work out what it would
  actually cost to get the photographs I need from each provider.
</p>

{/* ====================================
    STEP 01 / REQUEST COMPARABLE QUOTES
==================================== */}

<div className="jpq-step">
  <span className="jpq-eyebrow">
    Step 01 / Standardise the brief
  </span>

  <h3>
    Give Every Photographer the Same Brief
  </h3>

  <p>
    Before contacting anyone, I’d spend 15 minutes putting together a brief.
    Nothing particularly elaborate, just enough information for a
    photographer to understand the assignment and give me a realistic quote.
  </p>

  <p>
    Here’s an example of what that could look like for a ready-to-wear
    collection launch:
  </p>




        {/* SAMPLE PHOTOGRAPHY BRIEF */}

        <div className="jpq-brief">

          <div className="jpq-brief-header">

            <div>

              <span className="jpq-eyebrow">
                Sample photography brief
              </span>

              <h4>
                Request for a photography quote
              </h4>

            </div>

            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
              <path d="M8 13h8" />
              <path d="M8 17h8" />
            </svg>

          </div>


          <dl className="jpq-brief-fields">

            <div>
              <dt>Project</dt>
              <dd>Ready-to-wear collection launch</dd>
            </div>

            <div>
              <dt>Photography scope</dt>
              <dd>8 fashion looks, 1 model</dd>
            </div>

            <div>
              <dt>Finished photographs</dt>
              <dd>12 professionally retouched images</dd>
            </div>

            <div>
              <dt>Creative direction</dt>
              <dd>
                Moodboard and shot list to be developed
                with the photographer
              </dd>
            </div>

            <div>
              <dt>Location</dt>
              <dd>
                Photography studio in Lagos
              </dd>
            </div>

            <div>
              <dt>Image usage</dt>
              <dd>
                Brand website and organic social media,
                Nigeria, for 12 months
              </dd>
            </div>

            <div>
              <dt>Delivery deadline</dt>
              <dd>
                Within 7 working days of the shoot
              </dd>
            </div>

            <div>
              <dt>Available budget</dt>
              <dd>
                ₦300,000 for photography, studio hire
                and creative preparation
              </dd>
            </div>

          </dl>


          <div className="jpq-brief-request">

            <span className="jpq-eyebrow">
              What I’d request
            </span>

            <p>
              Please provide an itemised quote
              showing what is included, any
              additional expenses, your payment
              terms and the total amount payable.
            </p>

          </div>


          <p className="jpq-source-note">
            Illustrative brief. Replace the project
            details with your own requirements.
            Model fees, styling and makeup are
            outside this example’s stated budget.
          </p>

        </div>


        <p>
          Giving photographers this information
          upfront means they can quote for the
          job you actually need done. It also
          makes it much easier to identify
          which proposal offers better value
          when the replies come in.
        </p>

      </div>


      {/* ====================================
          STEP 02 / NORMALISE THE QUOTES
      ==================================== */}

      <div className="jpq-step">

        <span className="jpq-eyebrow">
          Step 02 / Compare like for like
        </span>

        <h3>
          Work Out What Each Quote Will
          Actually Cost You
        </h3>

        <p>
          Say two photographers respond to that
          brief. One quotes ₦150,000 for photography,
          while the other quotes ₦220,000.
          At first glance, you’d probably be
          inclined to explore the cheaper option.
        </p>

        <p>
          But the first photographer only includes
          ten finished images, with studio hire
          and creative preparation charged separately.
          The second includes everything you
          requested in the original brief.
        </p>

        <p>
          Here’s how I’d compare the two proposals
          before making a decision.
        </p>


        {/* QUOTE COMPARISON */}

        <div className="jpq-comparison">

          <div className="jpq-comparison-heading">

            <span className="jpq-eyebrow">
              Worked example
            </span>

            <h4>
              Two quotes. One photography brief.
            </h4>

            <p>
              Required output: 12 finished photographs.
            </p>

          </div>


          <div className="jpq-quote-grid">


            {/* PHOTOGRAPHER A */}

            <div className="jpq-quote-card">

              <span className="jpq-eyebrow">
                Photographer A
              </span>

              <div className="jpq-initial-price">
                ₦150,000
              </div>

              <span className="jpq-price-caption">
                Initial photography fee
              </span>


              <dl className="jpq-quote-breakdown">

                <div>
                  <dt>Studio hire</dt>
                  <dd>₦60,000</dd>
                </div>

                <div>
                  <dt>Creative preparation</dt>
                  <dd>₦40,000</dd>
                </div>

                <div>
                  <dt>Images included</dt>
                  <dd>10 images</dd>
                </div>

                <div>
                  <dt>
                    2 additional images
                  </dt>
                  <dd>₦20,000</dd>
                </div>

              </dl>


              <div className="jpq-quote-total">

                <span className="jpq-eyebrow">
                  Comparable total
                </span>

                <strong>
                  ₦270,000
                </strong>

                <span className="jpq-price-caption">
                  12 finished photographs
                </span>

              </div>

              <div className="jpq-per-image">

                <span>
                  Effective cost per image
                </span>

                <strong>
                  ₦22,500
                </strong>

              </div>

            </div>


            {/* PHOTOGRAPHER B */}

            <div className="jpq-quote-card jpq-quote-featured">

              <span className="jpq-eyebrow">
                Photographer B
              </span>

              <div className="jpq-initial-price">
                ₦220,000
              </div>

              <span className="jpq-price-caption">
                Initial photography fee
              </span>


              <dl className="jpq-quote-breakdown">

                <div>
                  <dt>Studio hire</dt>
                  <dd>Included</dd>
                </div>

                <div>
                  <dt>Creative preparation</dt>
                  <dd>Included</dd>
                </div>

                <div>
                  <dt>Images included</dt>
                  <dd>12 images</dd>
                </div>

                <div>
                  <dt>Additional images needed</dt>
                  <dd>None</dd>
                </div>

              </dl>


              <div className="jpq-quote-total">

                <span className="jpq-eyebrow">
                  Comparable total
                </span>

                <strong>
                  ₦220,000
                </strong>

                <span className="jpq-price-caption">
                  12 finished photographs
                </span>

              </div>

              <div className="jpq-per-image">

                <span>
                  Effective cost per image
                </span>

                <strong>
                  ₦18,333
                </strong>

              </div>

            </div>


          </div>


          {/* COMPARABLE COST VISUALISATION */}

          <div className="jpq-cost-chart">

            <span className="jpq-eyebrow">
              Total cost for the same deliverables
            </span>


            <div className="jpq-chart-row">

              <div className="jpq-chart-label">

                <span>
                  Photographer A
                </span>

                <strong>
                  ₦270,000
                </strong>

              </div>

              <div
                className="jpq-chart-track"
                aria-hidden="true"
              >

                <div
                  className="jpq-chart-bar jpq-chart-bar-a"
                  style={{ width: '100%' }}
                />

              </div>

            </div>


            <div className="jpq-chart-row">

              <div className="jpq-chart-label">

                <span>
                  Photographer B
                </span>

                <strong>
                  ₦220,000
                </strong>

              </div>

              <div
                className="jpq-chart-track"
                aria-hidden="true"
              >

                <div
                  className="jpq-chart-bar jpq-chart-bar-b"
                  style={{ width: '81.48%' }}
                />

              </div>

            </div>

          </div>


          {/* COMPARISON RESULTS */}

          <div className="jpq-results">

            <div className="jpq-result">

              <strong>₦50k</strong>

              <span>
                Potential saving
              </span>

            </div>

            <div className="jpq-result">

              <strong>18.5%</strong>

              <span>
                Lower comparable cost
              </span>

            </div>

            <div className="jpq-result">

              <strong>12</strong>

              <span>
                Images from either quote
              </span>

            </div>

          </div>


          <p className="jpq-source-note">
            Hypothetical quotes for illustration,
            not actual supplier rates. Both proposals
            assume comparable creative scope, image
            quality, usage rights and delivery terms.
            Shared expenses such as talent, styling
            and makeup are excluded from both.
            Confirm applicable taxes before comparing
            final payable amounts.
          </p>

        </div>


        <p>
          The interesting thing here is that
          Photographer B initially appears to be
          ₦70,000 more expensive. But once both
          quotes cover the same brief, they’re
          actually ₦50,000 cheaper.
        </p>


      </div>


      {/* ====================================
          STEP 03 / FINAL BOOKING DECISION
      ==================================== */}

      <div className="jpq-step">

        <span className="jpq-eyebrow">
          Step 03 / Make the booking decision
        </span>

        
<h3>
  What I’d Confirm Before Paying a Deposit
</h3>

<p>
  By this point, I’d have a fairly good idea of which photographer I want to
  work with. Before making the booking, though, I’d want to clear up
  anything that could cause a disagreement later.
</p>

<div className="jpq-decision-list">
  {/* CHECK 01 */}

  <div className="jpq-decision-item">
    <span
      className="jpq-decision-number"
      aria-hidden="true"
    >
      01
    </span>

    <div>
      <h4>
        Confidence in their ability to deliver
      </h4>

      <p>
        I’d ask to see a complete project similar to mine. It’s much easier
        to assess a photographer’s consistency across an entire collection
        than from a handful of carefully selected portfolio images.
      </p>
    </div>
  </div>

  {/* CHECK 02 */}

  <div className="jpq-decision-item">
    <span
      className="jpq-decision-number"
      aria-hidden="true"
    >
      02
    </span>

    <div>
      <h4>
        A confirmed production budget
      </h4>

      <p>
        Ask for a final quote that reflects everything discussed during the
        initial consultation. If you’re paying for studio hire, models or
        styling separately, make sure those costs have also been confirmed.
      </p>
    </div>
  </div>

  {/* CHECK 03 */}

  <div className="jpq-decision-item">
    <span
      className="jpq-decision-number"
      aria-hidden="true"
    >
      03
    </span>

    <div>
      <h4>
        Clear booking and payment terms
      </h4>

      <p>
        Establish how much you need to pay upfront, when the remaining
        balance is due and what happens if the shoot needs to be postponed
        or cancelled.
      </p>
    </div>
  </div>
</div>



      </div>


      <p>
        If you’re still deciding which
        photographers to approach, I’ve
        shortlisted the{' '}

        <a
          href="/journal/best-freelance-photographers-lagos"
          target="_blank"
          rel="noopener noreferrer"
        >
          top five freelance photographers in Lagos
        </a>

        , comparing their portfolios,
        specialisations and suitability
        for different commercial assignments.
      </p>



      {/* ====================================
          06 / FREQUENTLY ASKED QUESTIONS
      ==================================== */}

      <h2
        id="photography-pricing-faqs"
        data-toc="Frequently asked questions"
      >
        Frequently Asked Questions
      </h2>


      <h3>
        Is it more affordable to hire a freelance
        photographer or a photography studio in Lagos?
      </h3>

      <p>
   Not necessarily. If you’re photographing your team at your office in Lagos, hiring a freelance photographer could work out cheaper because you won’t need to pay for studio space. But if you need a studio anyway, it’s worth looking at photographers who have their own facilities, as they may include studio access in their packages.
      
      </p>


      <h3>
        Can I negotiate photography prices in Lagos
        if I have a limited budget?
      </h3>

      <p>
   Yes. As a photographer, I’d much rather you tell me you have ₦100,000 to spend than leave me guessing what your budget is. We can then look at what’s achievable within that amount. You might need fewer finished photographs or a simpler creative setup, but that doesn’t necessarily mean compromising on the quality of the images.
     
      </p>


      <h3>
        How much does it cost to hire a photographer
        for multiple locations in Lagos?
      </h3>

      <p>
     For a fashion shoot across multiple locations in Lagos, I’d use my half-day and full-day rates of ₦150,000 and ₦280,000 as starting points, with transport and location fees budgeted separately. I’d also be mindful of Lagos traffic. Shooting in Lekki and Ikeja on the same day could leave you with considerably less time behind the camera than you anticipated.
     
     
      </p>


      <h3>
        Do photographers charge extra for shoots
        outside Lagos?
      </h3>

      <p>
     Yes. If you’re hiring a Lagos-based photographer for a shoot in Abuja, for instance, you’ll generally need to budget for transportation and accommodation alongside their photography fee. For my own assignments outside Lagos, I’ll work out the travel and production costs in advance and include them in your quote.
    
      </p>


      <h3>
        Is it more cost-effective to book several
        photography sessions together rather than
        individually?
      </h3>

      <p>
It can be. If you know your business will need fresh photography every month, I’d discuss those requirements with your photographer upfront rather than commission each shoot separately. There may be room to negotiate a better rate in exchange for regular bookings, particularly if the creative direction remains fairly consistent from month to month.
     
      </p>


      <h3>
        Can I pay for a commercial photography
        project in instalments rather than upfront?
      </h3>

      <p>
     Yes, although payment arrangements vary from one photographer to another. For a smaller commercial shoot, you might pay a deposit to secure the date and settle the balance closer to the shoot. If you’re commissioning a larger campaign that involves several weeks of preparation and production, it’s worth discussing a payment schedule that works for both parties.
      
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