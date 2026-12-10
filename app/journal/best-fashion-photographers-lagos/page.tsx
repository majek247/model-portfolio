import type { Metadata } from 'next';
import PostLayout from '@/components/PostLayout';
import { ArticleCTA } from '@/components/journal/Editorial';


// ============================================
// ARTICLE CONFIGURATION
// ============================================

const TITLE =
  'Top 5 Fashion Photographers in Lagos for Designers and Clothing Brands';

const DESCRIPTION =
  'Compare five fashion photographers in Lagos by their creative styles, fashion portfolios, photography rates and suitability for lookbooks, collection launches and editorial campaigns.';

const DATE = '2026-12-09';

const HERO =
  '/images/photography/latestmjhero.png';

const URL =
  '/journal/best-fashion-photographers-lagos';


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
  Lagos has no shortage of talented fashion photographers, but finding the
  right one for your clothing brand takes a little more digging than
  scrolling through Instagram.
</p>

<p>
  For this guide, I’ve shortlisted five fashion photographers, including
  myself, whose work I think is worth exploring. I’ve looked at their
  portfolios, the types of brands they work with
  and, where available, their pricing.
</p>

<p>
  Whether you’re an emerging designer preparing your first lookbook or an
  established brand planning your next seasonal campaign, this should help
  you narrow down your options.
</p>
      {/* ====================================
          PHOTOGRAPHER COMPARISON TABLE
      ==================================== */}

      <h2 data-toc="Photographers at a glance">
        Top 5 Fashion Photographers in Lagos at a Glance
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
                Emerging fashion brands, commercial
                lookbooks and fashion editorials
              </td>

              <td>
                ₦85,000–₦280,000+
              </td>

            </tr>

            <tr>

              <td>
                <a href="#ogaga-asamaige">
                  Ogaga Asamaige
                </a>
              </td>

              <td>
                Location-led fashion campaigns,
                collection launches and lifestyle imagery
              </td>

              <td>
                Request current quote
              </td>

            </tr>

            <tr>

              <td>
                <a href="#primus-ige">
                  Primus Ige
                </a>
              </td>

              <td>
                Ready-to-wear lookbooks and
                lifestyle fashion photography
              </td>

              <td>
                Request current quote
              </td>

            </tr>

            <tr>

              <td>
                <a href="#emmanuel-oyeleke">
                  Emmanuel Oyeleke
                </a>
              </td>

              <td>
                Established fashion brands, magazine
                editorials and larger studio productions
              </td>

              <td>
                Request current quote
              </td>

            </tr>

            <tr>

              <td>
                <a href="#daniel-obasi">
                  Daniel Obasi
                </a>
              </td>

              <td>
                Conceptual fashion photography,
                luxury campaigns and international editorials
              </td>

              <td>
                Request current quote
              </td>

            </tr>

          </tbody>

        </table>

      </div>

      <p>

        <em>
          Portfolio information was reviewed on
          10 December 2026. I’ve included my own
          photography services, so this is a shortlist
          based on publicly available work rather than
          an independent ranking. Confirm current
          availability and pricing directly with each
          photographer.
        </em>

      </p>



      {/* ====================================
          01 / MUIZ THOMAS
      ==================================== */}

      <h2
        id="muiz-thomas"
        data-toc="Muiz Thomas"
      >
        1. Muiz Thomas: Best for Emerging Fashion
        Brands, Lookbooks and Commercial Editorials
      </h2>




<p>
  I work in fashion as both a photographer and a model, which means I’m
  familiar with what goes into a collection shoot on either side of the
  camera. I can help with model selection, creative direction, posing and
  deciding how best to photograph each look.
</p>

<p>
  My advertising background also comes in useful when planning the shoot.
  I’ll want to know which garments you’re particularly keen to promote,
  where the images will appear and what your production budget looks like.
</p>

<p>
  You can explore my{' '}
  <a
    href="/photography/fashion-editorial#fe-work-title"
    target="_blank"
    rel="noopener noreferrer"
  >
    fashion and editorial photography portfolio
  </a>{' '}
  to get a sense of my work.
</p>

<figure style={{ margin: '24px 0 32px' }}>
  <a
    href="/photography/fashion-editorial#fe-work-title"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src="/images/journal/fashionportfolio.png"
      alt="Muiz Thomas fashion photography portfolio featuring fashion lookbooks, commercial campaigns and editorial photography in Lagos"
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
      Fashion lookbooks:
    </strong>{' '}
    Collection photography for online stores, wholesale presentations and
    seasonal catalogues.
  </li>

  <li>
    <strong>
      Fashion campaigns:
    </strong>{' '}
    Creative photography for collection launches, advertising and social
    media.
  </li>

  <li>
    <strong>
      Fashion editorials:
    </strong>{' '}
    Studio and location-based photography with an emphasis on creative
    direction, styling and composition.
  </li>
</ul>







      {/* MUIZ FASHION PHOTOGRAPHY PRICING */}

      <h3>
        Fashion Photography Packages and Pricing
      </h3>


      <p>
        I’ve structured my fashion photography packages
        around three things: how much shoot time we need,
        how many looks we’re photographing and how many
        finished images your brand requires.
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
                Mini Fashion Shoot
              </td>

              <td>
                ₦85,000
              </td>

              <td>
                Up to 2 hours
              </td>

              <td>
                3 looks, 1 model and
                6 retouched images
              </td>

              <td>
                5–7 working days
              </td>

            </tr>

            <tr>

              <td>
                Half-Day Shoot
              </td>

              <td>
                ₦150,000
              </td>

              <td>
                Up to 4 hours
              </td>

              <td>
                6 looks, up to 2 models
                and 12 retouched images
              </td>

              <td>
                7 working days
              </td>

            </tr>

            <tr>

              <td>
                Full-Day Shoot
              </td>

              <td>
                ₦280,000
              </td>

              <td>
                Up to 8 hours
              </td>

              <td>
                10 looks, creative direction
                and 20 retouched images
              </td>

              <td>
                10 working days
              </td>

            </tr>

          </tbody>

        </table>

      </div>

      <p style={{ paddingTop: '15px' }}>
        If you’re launching a small capsule collection,
        the ₦85,000 package might be all you need.
        For a campaign involving several looks, different
        lighting setups or more creative compositions,
        I’d recommend allowing at least half a day.
      </p>

      <p>
        Both the half-day and full-day packages include
        creative direction and shoot planning, with the
        full-day package allowing more time for concept
        development and production preparation.
      </p>

      <p>
        Studio hire, models, makeup artists, fashion
        stylists, specialist props and applicable travel
        expenses are quoted separately. I can also
        prepare a custom quote for larger collections
        and more involved campaign productions.
      </p>

      <p>

        <strong>
          Best fit:
        </strong>

        {' '}

        Emerging designers, independent clothing brands
        and creative teams looking for collaborative
        creative direction, transparent photography
        pricing and commercially focused editorial imagery.

      </p>

      <ArticleCTA
        href="/photography/fashion-editorial"
        label="Explore my fashion photography portfolio and packages"
      />


    

{/* ====================================
          02 / OGAGA ASAMAIGE
      ==================================== */}

<h2
  id="ogaga-asamaige"
  data-toc="Ogaga Asamaige"
>
  2. Ogaga Asamaige: Best for Location-Led Fashion Campaigns and Collection Launches
</h2>

<p>
  If I were shortlisting photographers for a collection launch with a
  strong cultural or lifestyle concept, Ogaga Asamaige would be among my
  picks.
</p>

<p>
  I’d start with his campaign for{' '}
  <a
    href="https://asamaige.com/work/aso-ile-odun"
    target="_blank"
    rel="noopener noreferrer"
  >
    ASO’s <em>Ilé Odùn</em> collection
  </a>
  , followed by his menswear work for Ajadi and lookbook photography for
  Studio Bonnita.
</p>

<p>
  These projects should give you a good indication of his creative range,
  particularly if your brand needs both expressive campaign imagery and
  more straightforward photographs of the garments.
</p>

<h3>
  Core Photography Services
</h3>

<ul>
  <li>
    Fashion collection campaigns
  </li>

  <li>
    Commercial fashion editorials
  </li>

  <li>
    Lookbook and e-commerce photography
  </li>

  <li>
    Lifestyle and location-based photography
  </li>

  <li>
    Artist photography
  </li>
</ul>

<p>
  <strong>
    Pricing:
  </strong>{' '}
  Request a project-specific quote. For location shoots, I’d clarify
  whether transport, location permissions and additional production costs
  are included.
</p>

<p>
  <strong>
    Best fit:
  </strong>{' '}
  Contemporary clothing brands and designers commissioning seasonal
  campaigns with a strong sense of place and cultural identity.
</p>

<p>
  <a
    href="https://asamaige.com/services/fashion-photographer-lagos"
    target="_blank"
    rel="noopener noreferrer"
  >
    Explore Ogaga Asamaige’s fashion photography ↗
  </a>
</p>




{/* ====================================
          03 / PRIMUS IGE
      ==================================== */}

<h2
  id="primus-ige"
  data-toc="Primus Ige"
>
  3. Primus Ige: Best for Ready-to-Wear Lookbooks and Lifestyle Photography
</h2>

<p>
  If you’re running a ready-to-wear brand, you probably need new photographs
  more frequently than a designer releasing one or two major collections a
  year. And commissioning an elaborate editorial campaign every time you
  introduce a new garment isn’t necessarily the best use of your marketing
  budget.
</p>

<p>
  That’s where I’d consider Primus Ige. His portfolio spans fashion,
  lifestyle, portraiture and commercial photography, with his{' '}
  <a
    href="https://www.behance.net/igeprimus"
    target="_blank"
    rel="noopener noreferrer"
  >
    lookbook work for Bithiah Nigeria
  </a>{' '}
  offering a particularly relevant reference.
</p>


<h3>
  Core Photography Services
</h3>

<ul>
  <li>
    Ready-to-wear lookbooks
  </li>

  <li>
    Fashion and lifestyle photography
  </li>

  <li>
    Commercial brand campaigns
  </li>

  <li>
    Fashion and individual portraits
  </li>
</ul>

<p>
  <strong>
    Pricing:
  </strong>{' '}
  Request a project-specific quote based on your collection size, creative
  setups and required deliverables.
</p>

<p>
  <strong>
    Best fit:
  </strong>{' '}
  Clothing brands releasing collections regularly and looking to balance
  creative photography with the ongoing demands of e-commerce and content
  production.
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
          04 / EMMANUEL OYELEKE
      ==================================== */}

<h2
  id="emmanuel-oyeleke"
  data-toc="Emmanuel Oyeleke"
>
  4. Emmanuel Oyeleke: Best for Established Fashion Brands and Larger Studio Productions
</h2>

<p>
  Once you start bringing several models, stylists, makeup artists and
  creative directors onto the same set, you need a photographer who’s as
  comfortable managing the production as they are behind the camera.
</p>

<p>
  Emmanuel Oyeleke, founder of Zen Studios in Ilupeju, Lagos, is someone
  I’d consider for that scale of assignment. His{' '}
  <a
    href="https://emmanueloyeleke.mypixieset.com/fashion/"
    target="_blank"
    rel="noopener noreferrer"
  >
    fashion photography portfolio
  </a>{' '}
  includes work for BUI Fabrics, alongside editorial experience with
  Genevieve Magazine, Guardian Life and TW Magazine.
</p>

<p>
  If you’re planning a campaign with several lighting setups and a fairly
  extensive shot list, I’d explore what his studio and wider production
  team can offer. Having that infrastructure in place could save your
  marketing team a considerable amount of coordination.
</p>

<h3>
  Core Photography Services
</h3>

<ul>
  <li>
    Commercial fashion campaigns
  </li>

  <li>
    Fashion lookbooks and magazine editorials
  </li>

  <li>
    Beauty and lifestyle photography
  </li>

  <li>
    Creative direction and studio productions
  </li>
</ul>

<p>
  <strong>
    Pricing:
  </strong>{' '}
  Request a tailored proposal covering photography, studio hire, production
  support and retouching.
</p>

<p>
  <strong>
    Best fit:
  </strong>{' '}
  Established fashion brands, textile businesses and advertising agencies
  commissioning larger campaigns with more involved creative and production
  requirements.
</p>

<p>
  <a
    href="https://emmanueloyeleke.mypixieset.com/fashion/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Visit Emmanuel Oyeleke’s fashion portfolio ↗
  </a>
</p>





{/* ====================================
          05 / DANIEL OBASI
      ==================================== */}

<h2
  id="daniel-obasi"
  data-toc="Daniel Obasi"
>
  5. Daniel Obasi: Best for Conceptual Fashion Campaigns and International Editorials
</h2>

<p>
  Daniel Obasi is probably the photographer on this list whose creative
  input I’d be most reluctant to restrict. His background in styling,
  filmmaking, photography and art direction means there’s considerably
  more to his offering than the photographs themselves.
</p>

<p>
  His editorial credits include Vogue, i-D, Dazed and The Face, with
  fashion work associated with brands such as Lagos Space Programme and
  Orange Culture.
</p>

<p>
  If you’re a designer whose collections explore ideas around identity,
  heritage or contemporary African culture, I’d be particularly interested
  in what Daniel could bring to the campaign. 
</p>

<h3>
  Core Creative Services
</h3>

<ul>
  <li>
    Conceptual fashion photography
  </li>

  <li>
    International fashion editorials
  </li>

  <li>
    Fashion styling and art direction
  </li>

  <li>
    Creative campaign development
  </li>

  <li>
    Fashion films
  </li>
</ul>

<p>
  <strong>
    Pricing:
  </strong>{' '}
  Request a project-specific quote covering creative development, production
  and image usage.
</p>

<p>
  <strong>
    Best fit:
  </strong>{' '}
  Luxury fashion labels, independent designers and creative agencies
  commissioning campaigns with a strong artistic or cultural premise.
</p>

<p>
  <a
    href="https://theagents.club/daniel-obasi/profile"
    target="_blank"
    rel="noopener noreferrer"
  >
    Explore Daniel Obasi’s portfolio and professional profile ↗
  </a>
</p>



{/* ====================================
          PHOTOGRAPHER EVALUATION
      ==================================== */}

<h2 data-toc="How to choose a fashion photographer">
  How to Choose the Right Fashion Photographer in Lagos
</h2>

<p>
  Now that you’ve seen what each photographer offers, I wouldn’t let an
  impressive portfolio make the decision for you. You still need someone
  who can photograph your collection, manage the creative requirements
  and deliver everything before launch day.
</p>

<p>
  Here’s what I’d clarify before booking:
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
            Relevant experience
          </strong>
        </td>
        <td>
          Can I see a complete collection you’ve photographed?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Creative input
          </strong>
        </td>
        <td>
          How involved will you be in developing the campaign?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Shoot duration
          </strong>
        </td>
        <td>
          How many looks can we cover within the allocated time?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Production costs
          </strong>
        </td>
        <td>
          Are models, studio hire, styling and makeup included?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Finished images
          </strong>
        </td>
        <td>
          How many retouched photographs will I receive per look?
        </td>
      </tr>

      <tr>
        <td>
          <strong>
            Usage and delivery
          </strong>
        </td>
        <td>
          Where can I use the images, and when will they be ready?
        </td>
      </tr>
    </tbody>
  </table>
</div>


<p style={{ paddingTop: '25px' }}>
  Once you’ve narrowed down your options, I’d put the quotes side by side
  and look at what each photographer is actually taking responsibility
  for. There’s quite a difference between paying someone to photograph your
  collection and paying them to help produce the entire campaign.
</p>

<p>
  For a better idea of what both might cost, I’ve written a separate guide
  on{' '}
  <a
    href="/journal/fashion-photographer-cost-lagos"
    target="_blank"
    rel="noopener noreferrer"
  >
    how much a fashion photographer charges in Lagos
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