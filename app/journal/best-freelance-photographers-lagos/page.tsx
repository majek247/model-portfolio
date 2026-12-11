import type { Metadata } from 'next';
import PostLayout from '@/components/PostLayout';
import { ArticleCTA } from '@/components/journal/Editorial';


// ============================================
// ARTICLE CONFIGURATION
// ============================================

const TITLE =
  'Top 5 Freelance Photographers in Lagos for Hire';

const DESCRIPTION =
  'Compare five freelance photographers in Lagos by their specialisations, commercial portfolios, photography rates and suitability for your next brand campaign.';

const DATE = '2026-12-09';

const HERO =
  "/images/photography/latestmjhero.png";

const URL =
  '/journal/best-freelance-photographers-lagos';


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
  If you’re comparing freelance photographers in Lagos, there are probably three things you want to establish before committing to a shoot: the quality of images they can produce, how much they’ll charge and whether they can deliver within your campaign timeline.
      </p>

      <p>
  As a photographer, these are also the things I prefer to establish early when discussing a new commercial brief.
     
      </p>

      <p>
In this guide, I’ve shortlisted five Lagos-based photographers across product photography, fashion, corporate headshots and editorial campaigns. I’ve also included my own services and compared each photographer’s publicly available portfolio, specialisations and pricing to help you decide who to approach.
     
     </p>


      {/* ====================================
          PHOTOGRAPHER COMPARISON TABLE
      ==================================== */}

      <h2 data-toc="Photographers at a glance">
        Top 5 Freelance Photographers in Lagos at a Glance
      </h2>

      <div style={{ overflowX: 'auto' }}>

        <table>

          <thead>

            <tr>
              <th>Photographer</th>
              <th>Best for</th>
              <th>Pricing</th>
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
                Commercial product campaigns and corporate
                headshots
              </td>

              <td>
       ₦50,000–₦320,000+
              </td>

            </tr>

            <tr>

              <td>
                <a href="#ogaga-asamaige">
                  Ogaga Asamaige
                </a>
              </td>

              <td>
                Fashion campaigns, artist portraits and
                entertainment brands
              </td>

              <td>
                Custom quote
              </td>

            </tr>

            <tr>

              <td>
                <a href="#primus-ige">
                  Primus Ige
                </a>
              </td>

              <td>
                Fashion lookbooks, brand photography and events
              </td>

              <td>
                Request current rates
              </td>

            </tr>

            <tr>

              <td>
                <a href="#aisha-ife">
                  Aisha Ife
                </a>
              </td>

              <td>
                Creative still-life photography, beauty and
                consumer products
              </td>

              <td>
                Custom quote
              </td>

            </tr>

            <tr>

              <td>
                <a href="#francis-b-duke">
                  Francis B. Duke
                </a>
              </td>

              <td>
                Editorial portraits, model portfolios and
                retouching
              </td>

              <td>
                Request current rates
              </td>

            </tr>

          </tbody>

        </table>

      </div>

      <p>
        <em>
          Published prices and portfolio information were reviewed
          on 9 December 2026. Confirm availability and final
          production costs directly with each photographer.
        </em>
      </p>


      {/* ====================================
          01 / MUIZ THOMAS
      ==================================== */}

      <h2
        id="muiz-thomas"
        data-toc="Muiz Thomas"
      >
        1. Muiz Thomas: Best for Commercial Product
        Campaigns and Professional Headshots
      </h2>


<p>
  A bit about me first. I’m a{' '}
  <a href="/freelance-photographer-in-lagos" target="_blank" rel="noopener noreferrer">
    freelance photographer based in Lagos
  </a>,{' '}
 and I come from an advertising background. That’s probably why I’m particularly drawn to commercial photography.
</p>

<p>
  If you come to me with a product you’re launching, for instance, I
  want to understand who’s buying it, what makes it different and
  where the photographs will appear. That helps me develop a concept
  that works for your brand, whether the images are going on a
  billboard, a product page or an Instagram carousel.
</p>

<p>
  To give you an idea of how I approach creative briefs, here are
  three personal projects from my portfolio:
</p>

<ul>
  <li>
    <strong>
      <a href="/photography/product-photography/nutzy-ayo" target="_blank" rel="noopener noreferrer">
        Nutzy × Ayò:
      </a>
    </strong>{' '}
    I wanted to build a campaign around a familiar Nigerian family
    moment, using Nutzy peanuts as playing pieces in a game of Ayò.
  </li>

  <li>
    <strong>
      <a href="/photography/product-photography/dove-skin-as-canvas" target="_blank" rel="noopener noreferrer">
        Dove, Skin as Canvas:
      </a>
    </strong>{' '}
    I explored how something as simple as applying body lotion could
    become the central visual idea of a skincare campaign.
  </li>

  <li>
    <strong>
      <a href="/photography/product-photography/313eko" target="_blank" rel="noopener noreferrer">
        313EKO, Crafted Form:
      </a>
    </strong>{' '}
    Here, I wanted to draw attention to the smaller details of
    handcrafted footwear, from the leather grain to the stitching and
    construction.
  </li>
</ul>


<p>
  I also offer{' '}
  <a href="/photography/professional-headshots" target="_blank" rel="noopener noreferrer">
    professional headshots and corporate team photography
  </a>
  . If your company is going through a rebrand, updating its website
  or simply wants more consistent photographs of its people, I can
  set up at your office and organise the session around your team’s
  working schedule.
</p>


      {/* MUIZ — PRICING TABLE */}

      <h3>
        Photography Packages and Pricing
      </h3>

      <div style={{ overflowX: 'auto' }}>

        <table>

          <thead>

            <tr>
              <th>Package</th>
              <th>Price</th>
              <th>Deliverables</th>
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
                3 retouched portraits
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
                6 retouched portraits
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
                Up to 10 employees, 2 portraits each
              </td>

            </tr>

            <tr>

              <td>
                Catalogue Essentials
              </td>

              <td>
                ₦60,000
              </td>

              <td>
                Up to 10 products. 10 retouched catalogue images, white or neutral background
              </td>

            </tr>

            <tr>

              <td>
                Catalogue Plus
              </td>

              <td>
                ₦120,000
              </td>

              <td>
                Up to 20 products. 25 retouched images, including 5 styled product photographs
              </td>

            </tr>

            <tr>

              <td>
                Product Campaign
              </td>

              <td>
                ₦320,000
              </td>

              <td>
                Up to 8 hours. Up to 10 products, 20 retouched images and creative direction
              </td>

            </tr>

          </tbody>

        </table>

      </div>

      <p>
        Studio hire, external talent, specialist props and
        applicable travel expenses are quoted separately.
      </p>

      <p>

        <strong>
          Best fit:
        </strong>

        {' '}

        Marketing teams that want clearly defined deliverables,
        transparent photography costs and the option to commission
        creative direction alongside photography.

      </p>

      <ArticleCTA
        href="/freelance-photographer-in-lagos"
        label="Explore my photography services and portfolio"
      />


      {/* ====================================
          02 / OGAGA ASAMAIGE
      ==================================== */}

      <h2
        id="ogaga-asamaige"
        data-toc="Ogaga Asamaige"
      >
        2. Ogaga Asamaige: Best for Fashion Campaigns
        and Entertainment Brands
      </h2>


<p>
  One thing I like about Ogaga’s portfolio is how much thought goes
  into the world surrounding the subject. The location, styling and
  choice of props feel like part of the story rather than things added
  simply to fill the frame.
</p>

<p>
  A good example is his work on <a
  href="https://asamaige.com/work/aso-ile-odun"
  target="_blank"
  rel="noopener noreferrer"
  className="underline"
>
  ASO’s <em>Ilé Odùn</em>
</a>{" "}
collection. The
  campaign featured 20 looks photographed across different Lagos
  settings, using residential architecture, a vintage Mercedes and
  railway tracks. His portfolio also includes two campaigns for Chi’s
  Luxe Braiding Hair and a menswear campaign for Ajadi.
</p>


<h3>
  Core Photography Services
</h3>

<ul>
  <li>
    Commercial and advertising campaigns
  </li>

  <li>
    Fashion editorials and collection launches
  </li>

  <li>
    Artist portraits and album artwork
  </li>

  <li>
    Lookbook and e-commerce photography
  </li>
</ul>

<p>
  <strong>
    Pricing:
  </strong>{' '}
  Ogaga quotes on a project basis, so you’ll need to share your
  creative brief, expected deliverables and production requirements
  to get an accurate figure.
</p>

<p>
  <strong>
    Best fit:
  </strong>{' '}
  Fashion brands launching seasonal collections, record labels
  developing visual identities for artists and beauty brands
  commissioning editorial-led campaigns.
</p>

<p>
  <a
    href="https://asamaige.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Visit Ogaga Asamaige’s portfolio ↗
  </a>
</p>



      {/* ====================================
          03 / PRIMUS IGE
      ==================================== */}

      <h2
        id="primus-ige"
        data-toc="Primus Ige"
      >
        3. Primus Ige: Best for Fashion Lookbooks
        and Lifestyle Photography
      </h2>

  

  <p>
Not every fashion shoot needs an elaborate set or a big production budget. Sometimes, what you really need is someone who understands clothes, knows how to direct models naturally and can make a relatively simple setup look visually interesting.

</p>

<p>
  That’s the kind of brief I’d consider Primus Ige for. His portfolio
  spans fashion, portraiture, lifestyle and event photography, with his
  filmmaking background bringing another dimension to his still images.
</p>

<h3>
  Core Photography Services
</h3>

<ul>
  <li>
    Fashion lookbooks and collection photography
  </li>

  <li>
    Editorial and lifestyle photography
  </li>

  <li>
    Brand photography
  </li>

  <li>
    Portraits and event coverage
  </li>
</ul>

<p>
  <strong>
    Pricing:
  </strong>{' '}
  Request a current quote. If you’re working with a fixed budget,
  establish how many looks you can realistically photograph within the
  allocated shoot time.
</p>

<p>
  <strong>
    Best fit:
  </strong>{' '}
  Emerging fashion labels and lifestyle brands that need a versatile
  collection of images without commissioning separate shoots for every
  marketing channel.
</p>

<p>
  <a
    href="https://primusige.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Visit Primus Ige’s portfolio ↗
  </a>
</p>


      {/* ====================================
          04 / AISHA IFE
      ==================================== */}

      <h2
        id="aisha-ife"
        data-toc="Aisha Ife"
      >
        4. Aisha Ife: Best for Creative Product
        Photography and Still-Life Campaigns
      </h2>

      
  <p>
  Product styling is probably one of the more underestimated aspects of
  commercial photography. You can have a beautifully designed product,
  good lighting and an expensive camera, but if the composition doesn’t
  work, the photograph can still feel a little flat.
</p>

<p>
  It’s one of the reasons I’d recommend looking through Aisha’s
  portfolio. She combines product photography with styling and creative
  direction, with projects for brands such as Olori Cosmetics, All and
  Sundae and Scentimental.
</p>


<h3>
  Core Photography Services
</h3>

<ul>
  <li>
    Creative product photography
  </li>

  <li>
    Still-life photography and product styling
  </li>

  <li>
    Beauty and skincare campaigns
  </li>

  <li>
    Creative direction and stop-motion GIFs
  </li>
</ul>

<p>
  <strong>
    Pricing:
  </strong>{' '}
  Contact Aisha for a project-specific quote. I’d establish whether
  props, styling materials and stop-motion assets are included before
  finalising your production budget.
</p>

<p>
  <strong>
    Best fit:
  </strong>{' '}
  Consumer brands that need creative product imagery for website
  banners, paid social campaigns, product launches and organic social
  content.
</p>

<p>
  <a
    href="https://aishaife.com/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Visit Aisha Ife’s portfolio ↗
  </a>
</p>


      {/* ====================================
          05 / FRANCIS B. DUKE
      ==================================== */}

      <h2
        id="francis-b-duke"
        data-toc="Francis B. Duke"
      >
        5. Francis B. Duke: Best for Editorial
        Portraits and Model Photography
      </h2>

<p>
  Something I pay particular attention to when looking at another
  photographer’s portrait work is how they handle expressions, lighting
  and skin texture. These are relatively small details, but they can
  make a huge difference to how you connect with the person in the
  photograph.
</p>

<p>
  That’s what interests me about Francis B. Duke’s work. He’s a
  Lagos-based portrait photographer and retoucher whose Behance
  portfolio includes projects such as <em>Tochi Biko</em>,{' '}
  <em>Black is King</em>, <em>ESSENCE</em> and the{' '}
  <em>GIGM Independence Campaign</em>.
</p>


<h3>
  Core Photography Services
</h3>

<ul>
  <li>
    Creative and editorial portraits
  </li>

  <li>
    Model portfolio photography
  </li>

  <li>
    Conceptual fashion photography
  </li>

  <li>
    Professional image retouching
  </li>
</ul>

<p>
  <strong>
    Pricing:
  </strong>{' '}
  Contact Francis for a tailored quote. I’d also discuss the level of
  retouching required and whether additional image revisions are
  included in the photography fee.
</p>

<p>
  <strong>
    Best fit:
  </strong>{' '}
  Beauty brands, fashion publications, casting agencies and creative
  teams developing campaigns centred around people.
</p>

<p>
  <a
    href="https://www.behance.net/francisbduke"
    target="_blank"
    rel="noopener noreferrer"
  >
    Visit Francis B. Duke’s portfolio ↗
  </a>
</p>


 
{/* ====================================
          PHOTOGRAPHER EVALUATION
      ==================================== */}

<h2 data-toc="How to choose a photographer">
  How to Choose the Right Freelance Photographer in Lagos
</h2>

<p>
  I know how easy it is to get carried away looking through a
  photographer’s portfolio. You find a few images you love, check their
  Instagram and immediately start imagining what they could do for your
  brand.
</p>

<p>
  But before you book anyone (myself included), I’d encourage you to
  have a proper conversation about the project. A beautiful portfolio
  tells you something about a photographer’s creative abilities, but it
  doesn’t necessarily tell you how your own shoot will be organised,
  what it’ll cost or when you’ll receive the images.
</p>

<p>
  These are the things I’d want to get out of that initial conversation:
</p>

<div style={{ overflowX: 'auto' }}>
  <table>
    <thead>
      <tr>
        <th>What to evaluate</th>
        <th>Questions worth asking</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td>
          <strong>
            Relevant experience
          </strong>
        </td>
        <td>
          Can you show me a complete project similar to my brief?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Creative direction
          </strong>
        </td>
        <td>
          Can you develop the concept, or does my team need to
          provide one?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Production requirements
          </strong>
        </td>
        <td>
          Who handles studio bookings, casting, styling and
          sourcing props?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Finished images
          </strong>
        </td>
        <td>
          How many retouched photographs will I receive?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Image usage
          </strong>
        </td>
        <td>
          Are there any restrictions on where and how I can use
          the images?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Delivery
          </strong>
        </td>
        <td>
          Can you deliver ahead of our launch date?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Pricing
          </strong>
        </td>
        <td>
          What additional expenses should I account for?
        </td>
      </tr>
    </tbody>
  </table>
</div>


<p style={{ paddingTop: '15px' }}>
  Once you’ve narrowed down your options, give each photographer the
  same brief. Include your launch date, creative references, expected
  image count, distribution channels and available budget.
</p>

<p>
  It makes the comparison considerably easier and gives each
  photographer enough information to put together a meaningful quote
  rather than an estimate based on guesswork.
</p>

<p>
  If you’re preparing that budget now, my guide on{' '}
  <a
    href="/journal/freelance-photographer-cost-lagos"
    target="_blank"
    rel="noopener noreferrer"
  >
    how much a freelance photographer charges in Lagos
  </a>{' '}
  breaks down photography fees and the wider costs involved in
  commercial production.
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