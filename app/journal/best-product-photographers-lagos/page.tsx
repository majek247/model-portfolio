import type { Metadata } from 'next';
import PostLayout from '@/components/PostLayout';
import { ArticleCTA } from '@/components/journal/Editorial';


// ============================================
// ARTICLE CONFIGURATION
// ============================================

const TITLE =
  'Top 5 Product Photographers in Lagos for E-Commerce and Consumer Brands';

const DESCRIPTION =
  'Compare five product photographers in Lagos by their creative approach, commercial portfolios, photography rates and suitability for your next product launch or brand campaign.';

const DATE = '2026-12-09';

const HERO =
  "/images/photography/latestmjhero.png";

const URL =
  '/journal/best-product-photographers-lagos';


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
I shoot products, so naturally, there’s a degree of self-interest in me writing this article. But I’m also aware that my approach won’t suit every business or creative brief. Some brands need consistent e-commerce photography, while others need more involvement in creative direction and campaign development.
     
      </p>

      <p>
With that in mind, I’ve shortlisted five product photographers and studios in Lagos, including myself, comparing their portfolios, specialisations and publicly available pricing.
      </p>


      {/* ====================================
          PHOTOGRAPHER COMPARISON TABLE
      ==================================== */}

      <h2 data-toc="Photographers at a glance">
        Top 5 Product Photographers in Lagos at a Glance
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
                Commercial product launches and creative
                consumer brand campaigns
              </td>

              <td>
                ₦60,000–₦320,000+
              </td>

            </tr>

            <tr>

              <td>
                <a href="#aisha-ife">
                  Aisha Ife
                </a>
              </td>

              <td>
                Creative still-life photography,
                beauty and product styling
              </td>

              <td>
                Request current quote
              </td>

            </tr>

            <tr>

              <td>
                <a href="#simbi-studio">
                  Simbi Studio
                </a>
              </td>

              <td>
                Skincare, packaged food and home
                fragrance photography
              </td>

              <td>
                Request current quote
              </td>

            </tr>

            <tr>

              <td>
                <a href="#tami-michael-studios">
                  Tami Michael Studios
                </a>
              </td>

              <td>
                E-commerce product imagery, food
                and lifestyle photography
              </td>

              <td>
                Request current quote
              </td>

            </tr>

            <tr>

              <td>
                <a href="#belvaphilips-imagery">
                  Belvaphilips Imagery
                </a>
              </td>

              <td>
                Advertising campaigns, premium
                product imagery and CGI
              </td>

              <td>
                From ₦35,000 per image
              </td>

            </tr>

          </tbody>

        </table>

      </div>

      <p>
        <em>
          Portfolio information and published prices were
          reviewed on 9 December 2026. This is a shortlist
          based on publicly available work, not an
          independent ranking or assessment of every
          product photographer in Lagos.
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
        Launches and Creative Campaigns
      </h2>



<p>
  A bit about me first. I’m a{' '}
  <a
    href="/photography/product-photography"
    target="_blank"
    rel="noopener noreferrer"
  >
    product photographer based in Lagos
  </a>{' '}
  with a background in advertising, which comes in particularly handy when
  working on commercial product briefs.
</p>

<p>
  I’m familiar with campaign planning, audience research, brand
  positioning and developing creative ideas around a product. So, if
  you’re launching a new product or putting together an advertising
  campaign, I can help with more than just the photography.
</p>


<p>
  Of course, if you’ve already worked through all of that with your
  creative team and just need someone to execute the brief, that’s fine
  too.
</p>

<p>
  Here are three personal projects from my portfolio:
</p>

<ul>
  <li>
    <strong>
      <a
        href="/photography/product-photography/nutzy-ayo"
        target="_blank"
        rel="noopener noreferrer"
      >
        Nutzy × Ayò:
      </a>
    </strong>{' '}
    A food photography concept built around a familiar Nigerian family
    activity. I replaced the traditional Ayò seeds with Nutzy peanuts,
    turning the temptation to eat the playing pieces into the campaign’s
    central idea.
  </li>

  <li>
    <strong>
      <a
        href="/photography/product-photography/dove-skin-as-canvas"
        target="_blank"
        rel="noopener noreferrer"
      >
        Dove, Skin as Canvas:
      </a>
    </strong>{' '}
    A skincare concept where the product doubles as a creative prop. I
    used the white lotion to form a pair of wings across a model’s
    shoulders, with close-up compositions highlighting the cream’s
    texture.
  </li>

  <li>
    <strong>
      <a
        href="/photography/product-photography/313eko"
        target="_blank"
        rel="noopener noreferrer"
      >
        313EKO, Crafted Form:
      </a>
    </strong>{' '}
    A footwear photography concept focused on the brand’s craftsmanship,
    using detailed shots of the leather, stitching and construction
    alongside styled on-foot imagery.
  </li>
</ul>





      {/* MUIZ PRODUCT PHOTOGRAPHY SERVICES */}

      <h3>
        Core Photography Services
      </h3>

      <ul>

        <li>
          Commercial product photography
        </li>

        <li>
          Creative direction and campaign concept development
        </li>

        <li>
          E-commerce and catalogue photography
        </li>

        <li>
          Food, skincare and beauty photography
        </li>

        <li>
          Lifestyle product photography
        </li>

        <li>
          Product styling and image retouching
        </li>

      </ul>


      {/* MUIZ PRODUCT PHOTOGRAPHY PRICING */}

      <h3>
        Product Photography Packages and Pricing
      </h3>


<p>
  My first two packages are designed for businesses
  that need consistent product imagery for their
  online stores and social media channels. If you’re
  launching a product or developing an advertising
  campaign, the third package gives us more room
  for creative concept development, styling and
  more elaborate compositions.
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
  Package scope
</th>

              <th>
                Deliverables
              </th>

            </tr>

          </thead>

          <tbody>

            <tr>

              <td>
                Catalogue Essentials
              </td>

              <td>
                ₦60,000
              </td>

              <td>
                Up to 10 products
              </td>

              <td>
                10 retouched catalogue images, white or neutral background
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
                Up to 20 products
              </td>

              <td>
                25 retouched images, including 5 styled product photographs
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
                Up to 8 hours
              </td>

              <td>
                Up to 10 products, 20 retouched images and creative direction
              </td>

            </tr>

          </tbody>

        </table>

      </div>

      <p style={{ paddingTop: '15px' }}>
        If you’re working on a larger product launch,
        need multiple creative setups or want to
        develop a library of campaign images over
        several shoots, I can put together a
        tailored quote.
      </p>

      <p>
        Studio hire, external talent, specialist props
        and applicable travel expenses are quoted
        separately.
      </p>

      <p>

        <strong>
          Best fit:
        </strong>

        {' '}

        Consumer brands and marketing teams looking
        for a photographer who can contribute to the
        creative thinking behind a product campaign,
        as well as handle the photography itself.

      </p>

      <ArticleCTA
        href="/photography/product-photography"
        label="Explore my product photography portfolio and packages"
      />


      {/* ====================================
          02 / AISHA IFE
      ==================================== */}

      <h2
        id="aisha-ife"
        data-toc="Aisha Ife"
      >
        2. Aisha Ife: Best for Creative Still-Life
        Photography and Product Styling
      </h2>

      <p>
        Product styling is probably one of the more
        underestimated aspects of commercial photography.
        You can have a beautifully designed product,
        good lighting and an expensive camera, but if
        the composition doesn’t work, the photograph
        can still feel a little flat.
      </p>

      <p>
        It’s one of the reasons I’d recommend looking
        through Aisha’s portfolio. She combines product
        photography with styling and creative direction,
        with projects for brands such as{' '}

        <a
          href="https://www.behance.net/gallery/216526895/Olori-Cosmetics"
          target="_blank"
          rel="noopener noreferrer"
        >
          Olori Cosmetics
        </a>

        ,{' '}

        <a
          href="https://www.behance.net/gallery/242125497/All-and-Sundae-Lifestyle-Photography"
          target="_blank"
          rel="noopener noreferrer"
        >
          All and Sundae
        </a>

        {' '}and home fragrance brand{' '}

        <a
          href="https://www.behance.net/gallery/242125955/Scentimental"
          target="_blank"
          rel="noopener noreferrer"
        >
          Scentimental
        </a>

        .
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
          Beauty, skincare and fragrance photography
        </li>

        <li>
          Creative direction
        </li>

        <li>
          Stop-motion GIFs
        </li>

      </ul>

      <p>

        <strong>
          Pricing:
        </strong>

        {' '}

        Contact Aisha for a project-specific quote.
        I’d establish whether props, styling materials
        and stop-motion assets are included before
        finalising your production budget.

      </p>

      <p>

        <strong>
          Best fit:
        </strong>

        {' '}

        Beauty, skincare, fragrance and lifestyle
        brands that need thoughtfully styled product
        imagery for campaign launches, advertising
        and social media.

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
          03 / SIMBI STUDIO
      ==================================== */}

      <h2
        id="simbi-studio"
        data-toc="Simbi Studio"
      >
        3. Simbi Studio: Best for Skincare,
        Packaged Food and Consumer Products
      </h2>

      <p>
        Something I always look for in a product
        photographer’s portfolio is how they handle
        different types of packaging. Photographing
        a reflective glass bottle requires a different
        lighting approach from photographing a matte
        skincare tube or a transparent food container.
      </p>

      <p>
        Simbi Studio caught my attention because of
        the variety of consumer products represented
        in its portfolio. Its published work includes
        baby food photography for Baby Grubz, skincare
        photography for Skinn Goals and Dermal Organics,
        and home fragrance photography for Pearl Scents
        and AskaScents.
      </p>

      <p>
        There’s also work covering food and drinks
        for Masa Republic, spices for FS Spices
        and eyewear for GiftedClothingz.
      </p>


      <h3>
        Core Photography Services
      </h3>

      <ul>

        <li>
          Skincare and cosmetics photography
        </li>

        <li>
          Packaged food and beverage photography
        </li>

        <li>
          Candle and home fragrance photography
        </li>

        <li>
          Eyewear and consumer product photography
        </li>

      </ul>

      <p>

        <strong>
          Pricing:
        </strong>

        {' '}

        Request a current quote based on the number
        of products and finished images you need.
        I’d also ask how pricing changes when
        photographing multiple packaging variants
        using the same creative setup.

      </p>

      <p>

        <strong>
          Best fit:
        </strong>

        {' '}

        Skincare businesses, packaged food brands
        and consumer product companies looking to
        build a consistent photography library
        across several products.

      </p>

      <p>

        <a
          href="https://www.behance.net/simbishotswork"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Simbi Studio’s portfolio ↗
        </a>

      </p>


      {/* ====================================
          04 / TAMI MICHAEL STUDIOS
      ==================================== */}

      <h2
        id="tami-michael-studios"
        data-toc="Tami Michael Studios"
      >
        4. Tami Michael Studios: Best for E-Commerce,
        Food and Lifestyle Photography
      </h2>

      <p>
        I think there’s a tendency to focus so much
        on creative campaign imagery that the more
        straightforward commercial photographs
        sometimes become an afterthought.
      </p>

      <p>
        But if you’re selling products online,
        photographs that clearly communicate size,
        shape, colour and material are just as
        important as the more expressive images
        you use to introduce the collection.
      </p>

      <p>
        Tami Michael Studios is a Lagos-based
        photography studio with services covering
        product photography, food photography,
        corporate headshots and event photography.
      </p>

      <p>
        Its{' '}

        <a
          href="https://www.behance.net/Tami-Michael/projects"
          target="_blank"
          rel="noopener noreferrer"
        >
          commercial photography portfolio
        </a>

        {' '}includes e-commerce and lifestyle product
        imagery, with examples covering jewellery,
        footwear and food.
      </p>


      <h3>
        Core Photography Services
      </h3>

      <ul>

        <li>
          E-commerce and product photography
        </li>

        <li>
          Food and culinary photography
        </li>

        <li>
          Lifestyle product photography
        </li>

        <li>
          Corporate photography
        </li>

        <li>
          Studio and on-location photography
        </li>

      </ul>

      <p>

        <strong>
          Pricing:
        </strong>

        {' '}

        Request a tailored quote. If you have a large
        catalogue, I’d share a complete product list
        and specify how many angles, detail photographs
        and lifestyle images you need for each item.

      </p>

      <p>

        <strong>
          Best fit:
        </strong>

        {' '}

        Online retailers, food businesses, restaurants
        and consumer brands that need a combination
        of product, catalogue and lifestyle photography.

      </p>

      <p>

        <a
          href="https://www.behance.net/Tami-Michael/projects"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Tami Michael Studios’ portfolio ↗
        </a>

      </p>


      {/* ====================================
          05 / BELVAPHILIPS IMAGERY
      ==================================== */}

      <h2
        id="belvaphilips-imagery"
        data-toc="Belvaphilips Imagery"
      >
        5. Belvaphilips Imagery: Best for Advertising
        Campaigns and Premium Product Photography
      </h2>

      <p>
        There are certain product photography briefs
        where the production can get quite elaborate.
        You might want a beverage photographed with
        carefully controlled liquid splashes, a beauty
        product surrounded by custom-built props or
        a composition that combines photography with
        computer-generated elements.
      </p>

      <p>
        That’s where I’d consider an advertising
        photography agency like Belvaphilips Imagery.
        Its services extend beyond conventional
        product photography into commercial advertising,
        creative direction, product videos and CGI.
      </p>

      <p>
        What I also find useful from a marketing
        perspective is how the agency structures
        its pricing. Rather than requiring you to
        start every enquiry from scratch, it publishes
        different per-image rates according to the
        type of photography and level of production
        involved.
      </p>

      <p>
        That gives you a starting point for building
        a campaign budget, particularly if you
        already know how many finished assets your
        marketing team needs.
      </p>

      <h3>
        Core Photography Services
      </h3>

      <ul>

        <li>
          Commercial advertising photography
        </li>

        <li>
          Creative product and lifestyle photography
        </li>

        <li>
          E-commerce product photography
        </li>

        <li>
          Photography combined with CGI
        </li>

        <li>
          Product videos and stop-motion content
        </li>

      </ul>

      <p>

        <strong>
          Pricing:
        </strong>

        {' '}

        According to its{' '}

        <a
          href="https://www.belvaphilips.com/pricing"
          target="_blank"
          rel="noopener noreferrer"
        >
          published photography rates
        </a>

        , basic white-background photographs cost
        ₦35,000 per image, high-end campaign images
        cost ₦75,000 per image, and premium images
        combining photography with CGI cost
        ₦150,000 per image.

      </p>

      <p>
        The agency also offers membership plans
        for businesses that commission photography
        regularly. Confirm minimum order requirements,
        production costs and commercial usage terms
        before booking.
      </p>

      <p>

        <strong>
          Best fit:
        </strong>

        {' '}

        Established consumer brands, advertising
        agencies and marketing teams commissioning
        more elaborate product campaigns or
        requiring a regular supply of commercial
        product imagery.

      </p>

      <p>

        <a
          href="https://www.belvaphilips.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Belvaphilips Imagery’s portfolio ↗
        </a>

      </p>


      {/* ====================================
          PHOTOGRAPHER EVALUATION
      ==================================== */}

      <h2 data-toc="How to choose a product photographer">
        How to Choose the Right Product Photographer
        in Lagos
      </h2>


      <p>
Now that you’ve seen the work of all five photographers, I wouldn’t necessarily go with the one whose portfolio looks the most impressive.
      </p>

   

      <p>
I’d look at who has relevant product experience, who can work within your budget and, importantly, who can deliver the full range of images your business needs.
      </p>

      <p>
To make that decision a little easier, here’s what I’d establish with each photographer before committing to a shoot:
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
                  Product experience
                </strong>

              </td>

              <td>
                Have you photographed products with
                similar packaging, materials or textures?
              </td>

            </tr>

            <tr>

              <td>

                <strong>
                  Creative direction
                </strong>

              </td>

              <td>
                Can you develop the campaign concept,
                or does my team need to provide the
                moodboard and shot list?
              </td>

            </tr>

            <tr>

              <td>

                <strong>
                  Product styling
                </strong>

              </td>

              <td>
                Who sources the props, backgrounds,
                ingredients and other styling materials?
              </td>

            </tr>

            <tr>

              <td>

                <strong>
                  Pricing structure
                </strong>

              </td>

              <td>
                Am I being charged per product,
                finished image, creative setup
                or shoot duration?
              </td>

            </tr>

            <tr>

              <td>

                <strong>
                  Colour accuracy
                </strong>

              </td>

              <td>
                How will you maintain accurate product
                colours and consistent backgrounds
                across the collection?
              </td>

            </tr>

            <tr>

              <td>

                <strong>
                  Finished assets
                </strong>

              </td>

              <td>
                Will I receive images in the
                dimensions and formats needed for
                e-commerce, advertising and social media?
              </td>

            </tr>

            <tr>

              <td>

                <strong>
                  Commercial usage
                </strong>

              </td>

              <td>
                Can I use the photographs across
                digital advertising, packaging,
                print and retail materials?
              </td>

            </tr>

            <tr>

              <td>

                <strong>
                  Delivery and revisions
                </strong>

              </td>

              <td>
                When will I receive the final images,
                and how many rounds of revisions
                are included?
              </td>

            </tr>

          </tbody>

        </table>

      </div>

     <p style={{ paddingTop: '15px' }}>
If you’re unsure what a reasonable budget looks like, I’ve put together a separate guide on{' '}
        <a
          href="/journal/product-photography-cost-lagos"
          target="_blank"
          rel="noopener noreferrer"
        >
          how much product photography costs in Lagos
        </a>
        , including photography fees, creative
        preparation and the additional production
        expenses worth accounting for.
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