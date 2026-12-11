import type { Metadata } from 'next';
import PostLayout from '@/components/PostLayout';
import { ArticleCTA } from '@/components/journal/Editorial';
import HeadshotBudgetCalculator from '@/components/journal/HeadshotBudgetCalculator';


// ============================================
// ARTICLE CONFIGURATION
// ============================================

const TITLE =
  'How Much Do Professional Headshots Cost in Lagos in 2027?';

const DESCRIPTION =
  'Compare professional headshot prices in Lagos, from affordable LinkedIn portraits to executive branding and corporate team photography. Explore published rates, costs per employee and practical budgeting examples.';

const DATE = '2026-12-09';

const UPDATED = '2026-12-11';

const HERO =
  '/images/photography/latestmjhero.png';

const URL =
  '/journal/professional-headshots-cost-lagos';

const SERVICE_URL =
  '/photography/professional-headshots';

const ELITE_URL =
  'https://www.elitestudio.ng/headshot-photographer-lagos-nigeria/';

const CORPORATE_URL =
  'https://corporateheadshotafrica.com/pricing';

const CHROMA_URL =
  'https://www.chromaviistudios.com/packages';

const PHOTOGIRAFFE_URL =
  'https://www.thephotogiraffe.com/';

const NIMZ_URL =
  'https://nimzstudios.com/';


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
// RESEARCH DATA
// ============================================

const individualRates = [

  {
    provider: 'Elite Studio Nigeria',
    package: 'Bronze headshots',
    price: '₦12,000',
    images: '3 retouched images',
    href: ELITE_URL,
  },


  {
    provider: 'Photogiraffe',
    package: 'Individual portraits',
    price: 'From ₦44,000',
    images: '3+ edited images',
    href: PHOTOGIRAFFE_URL,
  },

  {
    provider: 'Muiz Thomas',
    package: 'Professional Headshots',
    price: '₦50,000',
    images: '3 retouched images',
    href: SERVICE_URL,
  },

  {
    provider: 'Corporate Headshot Africa',
    package: 'Standard individual',
    price: '₦80,000',
    images: '2 retouched images',
    href: CORPORATE_URL,
  },


  {
    provider: 'Chroma VII Studios',
    package: 'Solo Executive',
    price: '₦120,000',
    images: '4 retouched images',
    href: CHROMA_URL,
  },


  {
    provider: 'Corporate Headshot Africa',
    package: 'Premium',
    price: '₦185,000',
    images: '6 retouched images',
    href: CORPORATE_URL,
  },

  {
    provider: 'Nimz Studios',
    package: 'Executive commission',
    price: 'From ₦1,200,000',
    images: 'Agreed per commission',
    href: NIMZ_URL,
  },

];


const corporateRates = [

  {
    employees: 10,
    duration: '1–2 hours',
    mainland: 75000,
    island: 105000,
    portraits: 20,
    groupImages: 0,
  },

  {
    employees: 20,
    duration: '2–3 hours',
    mainland: 130000,
    island: 160000,
    portraits: 40,
    groupImages: 5,
  },

  {
    employees: 30,
    duration: '3–5 hours',
    mainland: 175000,
    island: 205000,
    portraits: 60,
    groupImages: 10,
  },

];


const myPackages = [

  {
    name: 'Professional Headshots',
    category: 'Individual professionals',
    price: 50000,
    features: [
      'Up to 45 minutes',
      'One person',
      'Up to 2 outfits',
      'One lighting setup',
      '3 professionally retouched portraits',
      'Delivery in 3–5 working days',
    ],
    bestFor:
      'LinkedIn profiles, CVs, professional biographies and company directories.',
  },

  {
    name: 'Executive Branding',
    category: 'Founders and executives',
    price: 100000,
    features: [
      'Up to 2 hours',
      'One person',
      'Up to 3 outfits',
      'Two lighting setups',
      '6 professionally retouched portraits',
      'Delivery in 5–7 working days',
    ],
    bestFor:
      'Leadership profiles, personal websites, press features and speaking engagements.',
  },

  {
    name: 'Corporate Team Portraits',
    category: 'Businesses and organisations',
    price: 250000,
    features: [
      'Up to 4 hours',
      'Up to 10 employees',
      '2 retouched portraits per person',
      'On-site photography setup',
      'Consistent visual direction',
      'Delivery in 7–10 working days',
    ],
    bestFor:
      'Company websites, leadership teams, staff directories and corporate communications.',
  },

];


const teamScenarios = [

  {
    employees: 5,
    portraits: 10,
    perPerson: 50000,
  },

  {
    employees: 8,
    portraits: 16,
    perPerson: 31250,
  },

  {
    employees: 10,
    portraits: 20,
    perPerson: 25000,
  },

];


const productionExpenses = [

  {
    title: 'Studio or location hire',
    description:
      'I’d ask to see a few photographs of your office before recommending a separate studio. A reasonably sized meeting room might be all we need.',
    check:
      'Check whether studio hire is included in your quote.',
    icon: 'studio',
  },

  {
    title: 'Hair, makeup and grooming',
    description:
      'For a leadership team, having someone on hand to attend to shiny skin, stray hairs and minor wardrobe adjustments can be quite useful throughout the shoot.',
    check:
      'Establish whether you need a dedicated makeup artist.',
    icon: 'grooming',
  },

  {
    title: 'Additional retouching',
    description:
      'There’s a difference between asking me to remove a temporary blemish and asking me to change the colour of someone’s jacket across several photographs. More extensive editing may require a separate fee.',
    check:
'Discuss what’s included in the photographer’s standard retouching.',
    icon: 'retouching',
  },

  {
    title: 'Additional office visits',
    description:
      'If three employees are away on the day of the shoot, returning to photograph them means setting up the equipment again, even if their individual sessions are relatively short.',
    check:
      'Ask what a follow-up visit would cost.',
    icon: 'calendar',
  },

  {
    title: 'Transport and equipment logistics',
    description:
      'When I’m working from your office, I’ll need to bring lighting equipment, stands and potentially a backdrop. The location and accessibility of your building can affect those arrangements.',
    check:
      'Confirm whether transportation is included.',
    icon: 'transport',
  },

  {
    title: 'Additional usage and deliverables',
    description:
      'Your marketing team may need high-resolution portraits for publications, while HR might need smaller versions for the staff directory. I’d establish those requirements before editing.',
    check:
      'Agree on file formats, usage rights and delivery requirements.',
    icon: 'document',
  },

];


// ============================================
// FAQ CONTENT
// ============================================




const faqs = [
  {
    question:
      'Do I need to pay a deposit when booking professional headshots in Lagos?',

    answer:
      'Most photographers will ask for a deposit to reserve your shoot date, particularly for corporate assignments where equipment, studio space or additional crew may need to be arranged in advance. If you’re booking on behalf of a company, I’d establish the payment terms early, especially if your finance department requires a formal invoice or has a longer payment approval process.',
  },

  {
    question:
      'What happens if we need to reschedule our corporate headshot session?',

    answer:
      'I appreciate that meetings get moved and executives sometimes have to travel at short notice. If you need to reschedule, I’d ask that you let me know as early as possible so we can find another suitable date. Any additional charges would depend on the notice given and whether I’ve already committed to expenses such as studio hire, equipment rental or external crew.',
  },

  {
    question:
      'Do photographers in Lagos charge extra for weekend or evening headshot sessions?',

    answer:
      'Some do, although I wouldn’t assume that a Saturday booking will automatically cost more than a weekday session. For me, it would depend on availability, the proposed working hours and whether the assignment requires additional crew. If photographing your employees outside normal office hours makes more sense for your business, mention that when requesting your quote so we can account for it from the beginning.',
  },

  {
    question:
      'Can I negotiate a corporate headshot photography package?',

    answer:
      'Absolutely. If you have a fixed budget, I’d much rather know what that figure is than put together a proposal that your company cannot approve. We can look at the number of finished portraits, shooting arrangements and production requirements to see where adjustments make sense. There may be a way to accommodate your budget without changing the quality of the photographs themselves.',
  },

  {
    question:
      'Do professional headshot photography prices include VAT?',

    answer:
      'I wouldn’t assume that the price advertised on a photographer’s website is necessarily the final amount your company will pay. Ask for a formal quotation that clearly states whether VAT is applicable and whether it is already included. This is particularly important if you’re comparing several suppliers or submitting a photography budget to your finance department for approval.',
  },

  {
    question:
      'Why do some headshot photographers charge considerably more than others?',

    answer:
      'When you book a photographer, you’re paying for more than the time they spend pressing the shutter. There’s the preparation, lighting, individual direction, image selection and retouching that happens around the shoot. Some photographers also specialise in working with executives or producing imagery for commercial use. I’d compare their portfolios and what their packages actually include rather than assume a higher price guarantees a better portrait.',
  },

  {
    question:
      'Can I book a photographer for headshots across multiple office locations in Lagos?',

    answer:
      'Yes. If your business operates from several offices, I can organise separate sessions while maintaining the same portrait style across each location. I’d want to know how many employees work at each office and whether we have suitable spaces to photograph them. Depending on the locations and headcount, scheduling the shoots across separate days may be more practical than moving equipment between offices during one booking.',
  },

  {
    question:
      'Can I book a corporate headshot photographer on a retainer?',

    answer:
      'Yes. If your company recruits regularly or frequently needs updated executive portraits for marketing and PR, I’d be happy to discuss an ongoing photography arrangement. We could agree on a monthly or quarterly allocation of photography time and finished images based on your requirements. It gives your HR and marketing teams a more predictable photography budget without having to request a new quote every time someone needs photographing.',
  },
];




// ============================================
// HELPERS
// ============================================

function formatNaira(value: number) {

  return `₦${value.toLocaleString('en-NG')}`;

}


function SourceLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {

  return (

    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>

  );

}


function ExpenseIcon({ name }: { name: string }) {

  return (

    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >

      {name === 'studio' && (

        <>
          <path d="M3 21V3h18v18" />
          <path d="M3 17h18" />
          <path d="M8 21v-4M16 21v-4" />
          <circle cx="12" cy="8" r="2" />
          <path d="M8 15v-1a4 4 0 0 1 8 0v1" />
        </>

      )}

      {name === 'grooming' && (

        <>
          <path d="m14 6 4 4" />
          <path d="m11 9 8-8 4 4-8 8" />
          <path d="M11 9c-3-1-6 1-6 4 0 3-2 4-4 5 5 2 10 0 12-3 1-2 0-4-2-6z" />
        </>

      )}

      {name === 'retouching' && (

        <>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </>

      )}

      {name === 'calendar' && (

        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
          <path d="M8 15h3M14 15h2" />
        </>

      )}

      {name === 'transport' && (

        <>
          <path d="M3 5h12v12H3z" />
          <path d="M15 9h4l3 4v4h-7" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="18" cy="18" r="2" />
        </>

      )}

      {name === 'document' && (

        <>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8M8 17h8" />
        </>

      )}

    </svg>

  );

}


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
  How much should you set aside for professional headshots in Lagos? ₦25,000?
  ₦100,000? ₦500,000 for your entire team?
</p>

<p>
  To give you a useful starting point, I’ve compared the publicly advertised
  rates of several Lagos photographers and studios, alongside my own
  packages. I’ll explain what each price range gets you, what might cost
  extra and how to budget for your specific photography requirements.
</p>

      {/* ====================================
          01 / MARKET PRICING
      ==================================== */}

      <h2
        id="professional-headshot-prices-lagos"
        data-toc="Headshot prices in Lagos"
      >
        How Much Do Professional Headshots
        Cost in Lagos?
      </h2>


<p>
  From the prices I’ve researched, you can expect to pay between ₦12,000 and
  ₦50,000 for individual professional headshots in Lagos and between ₦80,000
  and ₦185,000 for a more extensive executive portrait session. Some
  specialist executive photographers charge considerably more.
</p>

<p>
  To give you a better idea of where your budget might sit, I’ve compared my
  own photography packages with those of other photographers and studios in
  Lagos. I’ve also included the number of finished photographs you’ll
  receive with each package, so you can see exactly what you’re paying for.
</p>


      {/* MARKET PRICING TABLE */}

      <div className="jph-table-wrap">

        <table>

          <thead>

            <tr>
              <th>Photographer</th>
              <th>Package</th>
              <th>Advertised price</th>
              <th>Finished photographs</th>
            </tr>

          </thead>

          <tbody>

            {individualRates.map((rate) => (

              <tr key={`${rate.provider}-${rate.package}`}>

                <td>

                  <SourceLink href={rate.href}>
                    {rate.provider}
                  </SourceLink>

                </td>

                <td>
                  {rate.package}
                </td>

                <td>

                  <strong>
                    {rate.price}
                  </strong>

                </td>

                <td>
                  {rate.images}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <p className="jph-note">

        Advertised rates researched on
        11 December 2026 for 2027 budget
        planning. These are selected provider
        prices, not a statistical average of
        the Lagos photography market. 

      </p>




{/* ====================================
    02 / PRICING BY TYPE OF HEADSHOT
==================================== */}

<h2
  id="headshot-cost-by-type"
  data-toc="Costs by type of headshot"
>
  How Much Should You Budget for Different Types of Headshots?
</h2>

<p>
  Someone who needs a new photograph for LinkedIn might leave a shoot happy
  with just one image. A CEO, on the other hand, might need a formal portrait
  for the company website, something more relaxed for interviews and a few
  wider photographs for editorial use.
</p>

<p>
  When I’m putting together a photography quote, it’s these little details
  that help me determine how much time we actually need.
</p>

{/* INDIVIDUAL HEADSHOTS */}

<div className="jph-subsection">
  <span className="jph-eyebrow">
    01 / Individual professionals
  </span>

  <h3
    id="linkedin-headshot-cost"
    data-toc="LinkedIn headshots"
  >
    LinkedIn and Individual Professional Headshots
  </h3>

  <p>
    For a straightforward professional headshot session in Lagos, I’d budget
    between ₦12,000 and ₦50,000.
  </p>

  <p>
    You could bring a jacket and a more casual shirt, for example, and we
    could photograph both without having to change the entire studio setup.
    That gives you a more formal option for your company profile and
    something a little more relaxed for LinkedIn.
  </p>

  {/* PRICING COMPARISON */}

  <div className="jpc-grid jpc-grid-two">
    <div className="jpc-card">
      <span className="jpc-card-label">
        Budget studio option
      </span>

      <div className="jpc-price">
        ₦12k
      </div>

      <a
        className="jpc-provider"
        href={ELITE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Elite Studio Nigeria ↗
      </a>

      <div className="jpc-card-rule" />

      <ul>
        <li>30-minute studio session</li>
        <li>One outfit</li>
        <li>One background colour</li>
        <li>3 retouched portraits</li>
      </ul>
    </div>

    <div className="jpc-card">
      <span className="jpc-card-label">
        My individual package
      </span>

      <div className="jpc-price">
        ₦50k
      </div>

      <a
        className="jpc-provider"
        href={SERVICE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Muiz Thomas ↗
      </a>

      <div className="jpc-card-rule" />

      <ul>
        <li>Up to 45 minutes</li>
        <li>Up to 2 outfits</li>
        <li>One lighting setup</li>
        <li>3 retouched portraits</li>
      </ul>
    </div>
  </div>


</div>




{/* EXECUTIVE BRANDING */}

<div className="jph-subsection">
  <span className="jph-eyebrow">
    02 / Founders and business leaders
  </span>

  <h3
    id="executive-headshot-cost"
    data-toc="Executive branding portraits"
  >
    Executive Portraits and Personal Branding Photography
  </h3>

  <p>
    If I’m photographing a founder or a senior executive, I like to get a few
    different compositions out of each lighting setup before moving on to the
    next. I’ll take a close-up, pull back to include more of the body and
    shoot a few horizontal frames with space on either side of the subject.
  </p>




  {/* INSERT THREE IMAGE COMPOSITIONS */}

  <div className="jph-use-case-grid">
    <div className="jph-use-case">
      <span className="jph-eyebrow">
        01 / Close-up
      </span>

      <div
        className="jph-frame jph-frame-square"
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 100">
          <circle cx="60" cy="35" r="19" />
          <path d="M22 100V88C22 63 98 63 98 88V100" />
        </svg>
      </div>

      <strong>
        Professional profile
      </strong>

      <p>
        LinkedIn, leadership directories and speaker biographies.
      </p>
    </div>

    <div className="jph-use-case">
      <span className="jph-eyebrow">
        02 / Mid-length
      </span>

      <div
        className="jph-frame jph-frame-portrait"
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 100">
          <circle cx="60" cy="22" r="12" />
          <path d="M34 100V54C34 38 86 38 86 54V100" />
        </svg>
      </div>

      <strong>
        Executive portrait
      </strong>

      <p>
        Annual reports, press interviews and company announcements.
      </p>
    </div>

    <div className="jph-use-case">
      <span className="jph-eyebrow">
        03 / Wide composition
      </span>

      <div
        className="jph-frame jph-frame-landscape"
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 100">
          <circle cx="85" cy="30" r="13" />
          <path d="M64 100V62C64 45 106 45 106 62V100" />
          <path
            d="M12 30h30M12 40h22M12 50h26"
            strokeDasharray="3 3"
          />
        </svg>
      </div>

      <strong>
        Marketing imagery
      </strong>

      <p>
        Website banners, article headers and event promotional materials.
      </p>
    </div>
  </div>



  <p>
    It’s why I’d recommend budgeting between ₦100,000 and ₦185,000 for an
    executive portrait session. Rather than coming away with six slightly
    different headshots, you could build a small collection of photographs
    that your marketing or communications team can use across different
    projects.
  </p>


  <p>
    Here’s what several photographers in Lagos, including myself, charge for
    this type of session.
  </p>

  <div className="jph-table-wrap">
    <table>
      <thead>
        <tr>
          <th>Photographer</th>
          <th>Price</th>
          <th>What is advertised</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>
            <SourceLink href={SERVICE_URL}>
              Muiz Thomas
            </SourceLink>
          </td>

          <td>
            <strong>₦100,000</strong>
          </td>

          <td>
            Up to two hours, three outfits, six retouched portraits
          </td>
        </tr>

        <tr>
          <td>
            <SourceLink href={CHROMA_URL}>
              Chroma VII Studios
            </SourceLink>
          </td>

          <td>
            <strong>₦120,000</strong>
          </td>

          <td>
            Two backdrop options and four retouched portraits
          </td>
        </tr>

        <tr>
          <td>
            <SourceLink href={PHOTOGIRAFFE_URL}>
              Photogiraffe
            </SourceLink>
          </td>

          <td>
            <strong>From ₦150,000</strong>
          </td>

          <td>
            Half-day personal branding session, at least ten edited images
          </td>
        </tr>

        <tr>
          <td>
            <SourceLink href={CORPORATE_URL}>
              Corporate Headshot Africa
            </SourceLink>
          </td>

          <td>
            <strong>₦185,000</strong>
          </td>

          <td>
            Two outfits and six retouched portraits
          </td>
        </tr>

        <tr>
          <td>
            <SourceLink href={NIMZ_URL}>
              Nimz Studios
            </SourceLink>
          </td>

          <td>
            <strong>From ₦1,200,000</strong>
          </td>

          <td>
            Custom executive commission, with scope and usage agreed
            during consultation
          </td>
        </tr>
      </tbody>
    </table>
  </div>


</div>







{/* CORPORATE TEAM PHOTOGRAPHY */}

<div className="jph-subsection">
  <span className="jph-eyebrow">
    03 / Businesses and organisations
  </span>

  <h3
    id="corporate-team-headshot-cost"
    data-toc="Corporate team photography"
  >
    Corporate Headshots and Employee Photography
  </h3>

  <p>
For a company of ten employees, my corporate photography package brings the cost of an individual headshot session down from ₦50,000 to ₦25,000 per person. That's largely because I can photograph everyone in one location without having to set up my equipment for ten separate appointments.
  </p>

  <p>
  There are more affordable options in Lagos, too. Elite Studio Nigeria, for example, offers corporate packages for ten employees starting at ₦75,000. I've compared both packages below to give you an idea of what your company could budget and how much photography time that would buy you.
  </p>

  {/* CORPORATE PACKAGE COMPARISON */}

  <div className="jpc-grid jpc-grid-two">

    {/* ELITE STUDIO */}

    <div className="jpc-card">
      <span className="jpc-card-label">
        Budget corporate package
      </span>

      <div className="jpc-price">
        ₦75k–₦105k
      </div>

      <a
        className="jpc-provider"
        href={ELITE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Elite Studio Nigeria ↗
      </a>

      <div className="jpc-card-rule" />

      <ul>
        <li>Up to 10 employees</li>
        <li>1–2 hours of photography</li>
        <li>20 retouched portraits</li>
        <li>₦75,000 for Mainland locations</li>
        <li>₦105,000 for Island locations</li>
      </ul>

      <div className="jpc-card-rule" />

      <span className="jph-eyebrow">
        Cost per employee at full capacity
      </span>

      <div
        style={{
          fontSize: '1.5rem',
          fontWeight: 600,
          marginTop: '8px',
        }}
      >
        ₦7,500–₦10,500
      </div>
    </div>

    {/* MUIZ THOMAS */}

    <div className="jpc-card">
      <span className="jpc-card-label">
        My corporate team package
      </span>

      <div className="jpc-price">
        ₦250k
      </div>

      <a
        className="jpc-provider"
        href={SERVICE_URL}
      >
        Muiz Thomas ↗
      </a>

      <div className="jpc-card-rule" />

      <ul>
        <li>Up to 10 employees</li>
        <li>Up to 4 hours on location</li>
        <li>2 professionally retouched portraits per person</li>
        <li>On-site photography and lighting setup</li>
        <li>Individual posing and expression direction</li>
        <li>Consistent portrait style across the team</li>
        <li>Delivery in 7–10 working days</li>
      </ul>

      <div className="jpc-card-rule" />

      <span className="jph-eyebrow">
        Cost per employee at full capacity
      </span>

      <div
        style={{
          fontSize: '1.5rem',
          fontWeight: 600,
          marginTop: '8px',
        }}
      >
        ₦25,000
      </div>
    </div>

  </div>

  <p className="jph-note">
    Elite Studio Nigeria’s prices are based on its advertised
    Bronze corporate package. Both packages provide 20
    retouched individual portraits when ten employees
    are photographed. Confirm any additional production
    or travel costs before booking.
  </p>

  {/* EXPLAINING THE PRICE DIFFERENCE */}

  <h4>
    What Does the Additional Photography Time Get You?
  </h4>

  <p>
    The reason I allow up to four hours for ten employees
    is that not everyone will be equally comfortable in front
    of a camera. Some people need a little more direction
    with their posture or expressions, and I’d rather have
    time to work through that than rush them because the
    next employee is waiting.
  </p>

  <p>
    I’d also use that time to maintain consistency across
    the team, review photographs during the session and
    accommodate the occasional delay in someone’s
    meeting schedule.
  </p>

  {/* BOOKING DURATION VISUAL */}

  <div className="jph-location-chart">

    <span className="jph-eyebrow">
      Corporate photography comparison
    </span>

    <h4>
      Same headcount. Different booking durations.
    </h4>

    <div className="jph-chart-legend">
      <span>
        <i className="jph-legend-mainland" />
        Elite Studio Nigeria
      </span>

      <span>
        <i className="jph-legend-island" />
        Muiz Thomas
      </span>
    </div>

    <div className="jph-location-group">

      <div className="jph-location-heading">
        <strong>
          Elite Studio Nigeria
        </strong>
        <span>
          Up to 10 employees
        </span>
      </div>

      <div className="jph-location-row">
        <span>Duration</span>

        <div
          className="jph-chart-track"
          aria-hidden="true"
        >
          <div
            className="jph-chart-fill jph-mainland"
            style={{ width: '50%' }}
          />
        </div>

        <strong>1–2 hrs</strong>
      </div>

    </div>

    <div className="jph-location-group">

      <div className="jph-location-heading">
        <strong>
          My corporate team package
        </strong>
        <span>
          Up to 10 employees
        </span>
      </div>

      <div className="jph-location-row">
        <span>Duration</span>

        <div
          className="jph-chart-track"
          aria-hidden="true"
        >
          <div
            className="jph-chart-fill jph-island"
            style={{ width: '100%' }}
          />
        </div>

        <strong>4 hrs</strong>
      </div>

    </div>

    <div className="jph-chart-insight">

      <strong>
        2×
      </strong>

      <div>
        <span>
          Maximum advertised booking duration
        </span>

        <p>
          My four-hour package allows more time for
          individual direction, reviewing photographs
          and working around your employees’
          existing commitments.
        </p>
      </div>

    </div>

    <p className="jph-note">
      Bars represent maximum advertised booking durations,
      not guaranteed active shooting time. Both packages
      include 20 retouched portraits at full capacity.
    </p>

  </div>


</div>



{/* ====================================
    03 / ADDITIONAL HEADSHOT COSTS
==================================== */}

<h2
  id="additional-headshot-costs"
  data-toc="Additional headshot costs"
>
  What Additional Costs Should You Budget for Professional Headshots?
</h2>

<p>
  When I’m putting together a quote for a company, I like to establish what
  the business already has in place and what I’ll need to arrange. If you
  have a suitable meeting room at your office, for example, there’s probably
  no need to hire a studio. Similarly, not every employee needs professional
  makeup or grooming before sitting in front of the camera.
</p>

<p>
  Here are the expenses I’d discuss with you before finalising the
  photography budget.
</p>

<div className="jph-expense-grid">
  {productionExpenses.map((expense) => (
    <div
      className="jph-expense-card"
      key={expense.title}
    >
      <ExpenseIcon name={expense.icon} />

      <h3>
        {expense.title}
      </h3>

      <p>
        {expense.description}
      </p>

      <span>
        {expense.check}
      </span>
    </div>
  ))}
</div>



{/* ADDITIONAL IMAGE PRICING */}

<h3>
  How Much Do Additional Retouched Headshots Cost?
</h3>

<p>
I like to leave a little flexibility when it comes to image selection. You might book a package that includes three retouched portraits but find four or five photographs you'd genuinely like to keep.

</p>

<p>
My rate for additional retouching is ₦15,000 per photograph. For a corporate booking, here's what five extra portraits would add to your original photography fee.
</p>

<div className="jph-calculation">
  <span className="jph-eyebrow">
    Additional retouching example
  </span>

  <div className="jph-calculation-grid">
    <div>
      <span>Additional portraits</span>
      <strong>5</strong>
    </div>

    <span className="jph-calc-symbol">
      ×
    </span>

    <div>
      <span>Price per portrait</span>
      <strong>₦15k</strong>
    </div>

    <span className="jph-calc-symbol">
      =
    </span>

    <div className="jph-calc-result">
      <span>Additional cost</span>
      <strong>₦75k</strong>
    </div>
  </div>

  <p className="jph-note">
    Illustrative calculation based on my advertised additional retouching
    fee. Confirm applicability to your chosen package.
  </p>
</div>

<p>
If you already anticipate needing more photographs of certain members of your leadership team, let me know during the initial briefing so I can factor that into your quote.

</p>





      {/* ====================================
          04 / REDUCING CORPORATE COSTS
      ==================================== */}

      <h2
        id="reduce-corporate-headshot-cost"
        data-toc="How to reduce headshot costs"
      >
        How to Reduce the Cost of Corporate
        Headshots Without Compromising Quality
      </h2>

      <p>
     There are several ways I'd approach a corporate shoot differently if budget were a concern. Most involve making better use of the space, time and resources your company already has.
      </p>

      {/* ====================================
          01 / USE YOUR EXISTING OFFICE SPACE
      ==================================== */}

      <div
        style={{
          margin: '38px 0',
          paddingTop: '28px',
          borderTop: '1px solid rgba(242,238,227,0.15)',
        }}
      >

        <span
          style={{
            display: 'block',
            marginBottom: '12px',
            color: '#b2a48e',
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}
        >
          01 / Make use of your existing space
        </span>

        <h3
          id="office-headshot-photography-savings"
          data-toc="Save on studio rental"
        >
          Turn a Meeting Room Into a Temporary Studio
        </h3>

        <p>
        Before you spend money hiring a studio, send me a few photographs of your office. I'm mainly looking at the available floor space, ceiling height and how much control I'll have over the lighting.
        </p>

        <p>
     If the room works, I can bring the studio to you. It's one less expense to account for and saves your employees having to travel elsewhere for their portraits.
        </p>


        {/* OFFICE VS STUDIO COMPARISON */}

        <div
          style={{
            margin: '28px 0',
            padding: 'clamp(18px, 3vw, 34px)',
            background: '#141414',
            border: '1px solid rgba(242,238,227,0.15)',
            boxSizing: 'border-box',
          }}
        >

          <span
            style={{
              display: 'block',
              marginBottom: '12px',
              fontSize: '10px',
              color: '#b2a48e',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            Illustrative location cost comparison
          </span>

          <h4
            style={{
              margin: '0 0 10px',
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(28px, 3vw, 38px)',
              fontWeight: 400,
              lineHeight: 1.15,
              color: '#f2eee3',
            }}
          >
            Same team. Different shooting locations.
          </h4>

          <p
            style={{
              margin: '0 0 26px',
              fontSize: '13px',
              lineHeight: 1.7,
              color: '#bcb9b2',
            }}
          >
            Ten employees, two portraits per person
            and a four-hour photography booking.
          </p>


          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
              gap: '12px',
            }}
          >

            {[
              {
                name: 'Separate photography studio',
                photography: 250000,
                location: 60000,
                featured: false,
                description: 'Additional studio rental required',
              },
              {
                name: 'At your company office',
                photography: 250000,
                location: 0,
                featured: true,
                description: 'Client provides a suitable room',
              },
            ].map((option) => {

              const text = option.featured
                ? '#22201c'
                : '#f2eee3';

              const muted = option.featured
                ? '#62594a'
                : '#bcb9b2';

              const border = option.featured
                ? 'rgba(23,23,23,0.18)'
                : 'rgba(242,238,227,0.15)';

              return (

                <div
                  key={option.name}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    minWidth: 0,
                    padding: 'clamp(18px, 2.5vw, 26px)',
                    boxSizing: 'border-box',
                    background: option.featured
                      ? '#e5ddcc'
                      : '#1b1b1b',
                    border: `1px solid ${border}`,
                    color: text,
                  }}
                >

                  {/* LOCATION ILLUSTRATION */}

                  <div
                    style={{
                      marginBottom: '24px',
                      background: option.featured
                        ? '#d4cbb9'
                        : '#262521',
                      aspectRatio: '16 / 10',
                      overflow: 'hidden',
                    }}
                  >

                    <svg
                      viewBox="0 0 240 150"
                      width="100%"
                      height="100%"
                      aria-hidden="true"
                      fill="none"
                      stroke={option.featured ? '#716655' : '#a89b84'}
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >

                      {option.featured ? (

                        <>

                          {/* OFFICE WINDOWS */}

                          <rect
                            x="15"
                            y="13"
                            width="75"
                            height="85"
                          />

                          <path d="M40 13v85M65 13v85M15 55h75" />

                          {/* OFFICE TABLE */}

                          <path
                            d="M12 111L65 91L103 111L50 132Z"
                            fill="#b9ae9a"
                          />

                          <path d="M12 111v27M50 132v13M103 111v28" />

                          {/* TEMPORARY BACKDROP */}

                          <rect
                            x="119"
                            y="24"
                            width="96"
                            height="106"
                            fill="#c5bdad"
                          />

                          <path d="M114 130V19h106v111" />

                          {/* CHAIR */}

                          <rect
                            x="152"
                            y="78"
                            width="25"
                            height="25"
                            rx="2"
                          />

                          <path d="M152 104h28M157 104v24M175 104v24" />

                          {/* LIGHTING */}

                          <path d="M108 53L89 43L81 67L103 76Z" />

                          <path d="M96 70v58M96 128l-14 10M96 128l14 10" />

                        </>

                      ) : (

                        <>

                          {/* STUDIO BACKDROP */}

                          <path
                            d="M57 18h133v104Q190 134 205 134H43Q57 130 57 118Z"
                            fill="#37352f"
                          />

                          <path d="M51 133V15h145v118" />

                          {/* LEFT SOFTBOX */}

                          <path
                            d="M19 27L63 42L51 81L7 65Z"
                            fill="#4c473e"
                          />

                          <path d="M35 74v51M35 125l-15 15M35 125l15 15" />

                          {/* RIGHT SOFTBOX */}

                          <path
                            d="M183 42L226 27L237 65L194 81Z"
                            fill="#4c473e"
                          />

                          <path d="M211 74v51M211 125l-15 15M211 125l15 15" />

                          {/* PORTRAIT STOOL */}

                          <ellipse
                            cx="123"
                            cy="106"
                            rx="20"
                            ry="5"
                          />

                          <path d="M110 109v27M136 109v27M110 125h26" />

                        </>

                      )}

                    </svg>

                  </div>


                  <h4
                    style={{
                      margin: '0 0 10px',
                      fontFamily:
                        "'Cormorant Garamond', Georgia, serif",
                      fontSize: 'clamp(26px, 2.5vw, 34px)',
                      fontWeight: 400,
                      lineHeight: 1.15,
                      color: text,
                    }}
                  >
                    {option.name}
                  </h4>

                  <p
                    style={{
                      margin: '0 0 24px',
                      fontSize: '12px',
                      lineHeight: 1.6,
                      color: muted,
                    }}
                  >
                    {option.description}
                  </p>


                  <dl
                    style={{
                      margin: 'auto 0 0',
                      padding: 0,
                    }}
                  >

                    {[
                      {
                        label: 'Photography',
                        amount: option.photography,
                      },
                      {
                        label: 'Location hire',
                        amount: option.location,
                      },
                    ].map((item) => (

                      <div
                        key={item.label}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '12px',
                          padding: '14px 0',
                          borderTop: `1px solid ${border}`,
                          fontSize: '12px',
                        }}
                      >

                        <dt
                          style={{
                            margin: 0,
                            color: muted,
                          }}
                        >
                          {item.label}
                        </dt>

                        <dd
                          style={{
                            margin: 0,
                            fontWeight: 500,
                            color: text,
                            whiteSpace: 'nowrap',
                          }}
                        >
                          ₦{item.amount.toLocaleString('en-NG')}
                        </dd>

                      </div>

                    ))}

                  </dl>


                  <div
                    style={{
                      paddingTop: '23px',
                      borderTop: `1px solid ${border}`,
                    }}
                  >

                    <span
                      style={{
                        display: 'block',
                        fontSize: '10px',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: muted,
                      }}
                    >
                      Estimated subtotal
                    </span>

                    <strong
                      style={{
                        display: 'block',
                        marginTop: '12px',
                        fontFamily:
                          "'Cormorant Garamond', Georgia, serif",
                        fontSize: 'clamp(38px, 4vw, 54px)',
                        fontWeight: 400,
                        letterSpacing: '-0.045em',
                        lineHeight: 1,
                        color: text,
                      }}
                    >
                      ₦{(
                        option.photography +
                        option.location
                      ).toLocaleString('en-NG')}
                    </strong>

                  </div>

                </div>

              );

            })}

          </div>


          {/* SAVINGS VISUAL */}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '18px 28px',
              marginTop: '26px',
              padding: '24px 0',
              borderBlock:
                '1px solid rgba(242,238,227,0.15)',
            }}
          >

            <strong
              style={{
                fontFamily:
                  "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(40px, 5vw, 64px)',
                fontWeight: 400,
                lineHeight: 1,
                letterSpacing: '-0.045em',
                color: '#e5ddcc',
              }}
            >
              ₦60,000
            </strong>

            <div style={{ flex: '1 1 180px' }}>

              <strong
                style={{
                  display: 'block',
                  marginBottom: '7px',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#f2eee3',
                }}
              >
                Potential saving on location hire
              </strong>

              <p
                style={{
                  margin: 0,
                  fontSize: '12px',
                  lineHeight: 1.75,
                  color: '#bcb9b2',
                }}
              >
                Before accounting for any differences
                in transportation, equipment logistics
                or additional setup requirements.
              </p>

            </div>

          </div>


          <p
            style={{
              margin: '20px 0 0',
              fontSize: '11px',
              lineHeight: 1.8,
              color: '#bcb9b2',
            }}
          >
            Illustrative comparison using my published
            ₦250,000 Corporate Team Portraits package
            and a hypothetical ₦60,000 studio rental.
            This is not a confirmed studio quotation.
            The example assumes the office is provided
            at no additional rental cost.
          </p>

        </div>


      </div>



      {/* ====================================
          02 / ALLOCATE PORTRAITS ACCORDING TO USE
      ==================================== */}

      <div
        style={{
          margin: '38px 0',
          paddingTop: '28px',
          borderTop: '1px solid rgba(242,238,227,0.15)',
        }}
      >

        <span
          style={{
            display: 'block',
            marginBottom: '12px',
            fontSize: '10px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#b2a48e',
          }}
        >
          02 / Be selective about your deliverables
        </span>

        <h3
          id="allocate-corporate-headshot-deliverables"
          data-toc="Allocate portraits by employee"
        >
          Not Everyone Needs an Executive
          Branding Session
        </h3>

        <p>
      Having worked in advertising, I know how useful it is to have several portraits of a company's spokesperson. But I wouldn't necessarily recommend commissioning that same number of photographs for every employee.
        </p>

        <p>
       For a team of ten, I'd consider allocating four portraits to each senior executive and two to everyone else, as illustrated below.
       
        </p>


        {/* IMAGE ALLOCATION VISUAL */}

        <div
          style={{
            margin: '28px 0',
            padding: 'clamp(18px, 3vw, 34px)',
            background: '#141414',
            border: '1px solid rgba(242,238,227,0.15)',
          }}
        >

          <span
            style={{
              display: 'block',
              marginBottom: '12px',
              fontSize: '10px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#b2a48e',
            }}
          >
            Illustrative deliverable allocation
          </span>

          <h4
            style={{
              margin: '0 0 12px',
              fontFamily:
                "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(28px, 3vw, 38px)',
              fontWeight: 400,
              lineHeight: 1.15,
              color: '#f2eee3',
            }}
          >
            A ten-person team with different
            photography requirements
          </h4>

          <p
            style={{
              margin: '0 0 26px',
              fontSize: '13px',
              lineHeight: 1.75,
              color: '#bcb9b2',
            }}
          >
            Eight employees need standard headshots,
            while two executives require a broader
            selection of portraits.
          </p>


          {[
            {
              name: 'Employees',
              people: 8,
              imagesPerPerson: 2,
              colour: '#827969',
              usage: 'Staff directory, LinkedIn and company website',
            },
            {
              name: 'Senior executives',
              people: 2,
              imagesPerPerson: 4,
              colour: '#d5c9b3',
              usage: 'Leadership profiles, press and marketing materials',
            },
          ].map((group) => (

            <div
              key={group.name}
              style={{
                marginBottom: '25px',
                padding: '22px 0',
                borderTop:
                  '1px solid rgba(242,238,227,0.15)',
              }}
            >

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '22px',
                }}
              >

                <div>

                  <strong
                    style={{
                      display: 'block',
                      fontSize: '15px',
                      fontWeight: 500,
                      color: '#f2eee3',
                    }}
                  >
                    {group.people} {group.name.toLowerCase()}
                  </strong>

                  <span
                    style={{
                      display: 'block',
                      marginTop: '6px',
                      fontSize: '11px',
                      color: '#bcb9b2',
                    }}
                  >
                    {group.imagesPerPerson} portraits per person
                  </span>

                </div>

                <strong
                  style={{
                    fontFamily:
                      "'Cormorant Garamond', Georgia, serif",
                    fontSize: '36px',
                    lineHeight: 1,
                    fontWeight: 400,
                    color: group.colour,
                  }}
                >
                  {group.people * group.imagesPerPerson}
                  {' '}images
                </strong>

              </div>


              {/* INDIVIDUAL PORTRAIT ALLOCATION */}

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns:
                    'repeat(auto-fit, minmax(min(100%, 75px), 1fr))',
                  gap: '9px',
                }}
              >

                {Array.from({
                  length: group.people,
                }).map((_, index) => (

                  <div
                    key={index}
                    style={{
                      padding: '10px',
                      minWidth: 0,
                      boxSizing: 'border-box',
                      background: '#1d1d1d',
                      border:
                        '1px solid rgba(242,238,227,0.1)',
                    }}
                  >

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'center',
                        marginBottom: '10px',
                      }}
                      aria-hidden="true"
                    >

                      <svg
                        width="26"
                        height="30"
                        viewBox="0 0 24 28"
                        fill={group.colour}
                      >
                        <circle cx="12" cy="6" r="4" />
                        <path d="M5 14C5 8 19 8 19 14V26H5Z" />
                      </svg>

                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '4px',
                      }}
                      aria-hidden="true"
                    >

                      {Array.from({
                        length: group.imagesPerPerson,
                      }).map((_, imageIndex) => (

                        <div
                          key={imageIndex}
                          style={{
                            aspectRatio: '4 / 5',
                            background: group.colour,
                            opacity: 0.8,
                          }}
                        />

                      ))}

                    </div>

                    <span
                      style={{
                        display: 'block',
                        marginTop: '9px',
                        fontSize: '9px',
                        lineHeight: 1.5,
                        textAlign: 'center',
                        color: '#bcb9b2',
                      }}
                    >
                      {group.imagesPerPerson} portraits
                    </span>

                  </div>

                ))}

              </div>

              <p
                style={{
                  margin: '16px 0 0',
                  fontSize: '12px',
                  lineHeight: 1.7,
                  color: '#bcb9b2',
                }}
              >
                {group.usage}
              </p>

            </div>

          ))}


          {/* COMPARABLE IMAGE REQUIREMENTS */}

          <div
            style={{
              paddingTop: '24px',
              borderTop:
                '1px solid rgba(242,238,227,0.15)',
            }}
          >

            <span
              style={{
                display: 'block',
                marginBottom: '20px',
                fontSize: '10px',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#b2a48e',
              }}
            >
              Comparing the finished image requirements
            </span>


            {[
              {
                label: 'Four portraits for every employee',
                count: 40,
                colour: '#625d54',
              },
              {
                label: 'Portraits allocated according to requirements',
                count: 24,
                colour: '#d5c9b3',
              },
            ].map((item) => (

              <div
                key={item.label}
                style={{ marginBottom: '22px' }}
              >

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '16px',
                    marginBottom: '10px',
                    fontSize: '12px',
                    lineHeight: 1.5,
                    color: '#bcb9b2',
                  }}
                >

                  <span>{item.label}</span>

                  <strong
                    style={{
                      flexShrink: 0,
                      color: '#f2eee3',
                      fontWeight: 500,
                    }}
                  >
                    {item.count} images
                  </strong>

                </div>

                <div
                  style={{
                    width: '100%',
                    height: '12px',
                    background: '#292929',
                    overflow: 'hidden',
                  }}
                  aria-hidden="true"
                >

                  <div
                    style={{
                      width: `${item.count / 40 * 100}%`,
                      height: '100%',
                      background: item.colour,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>


          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit, minmax(min(100%, 130px), 1fr))',
              gap: '24px',
              marginTop: '28px',
              paddingTop: '24px',
              borderTop:
                '1px solid rgba(242,238,227,0.15)',
            }}
          >

            {[
              {
                value: '16',
                label: 'Fewer images to commission',
              },
              {
                value: '40%',
                label: 'Reduction in finished image count',
              },
              {
                value: '10',
                label: 'Employees still photographed',
              },
            ].map((item) => (

              <div key={item.label}>

                <strong
                  style={{
                    display: 'block',
                    marginBottom: '9px',
                    fontFamily:
                      "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(36px, 4vw, 50px)',
                    lineHeight: 1,
                    fontWeight: 400,
                    letterSpacing: '-0.04em',
                    color: '#e5ddcc',
                  }}
                >
                  {item.value}
                </strong>

                <span
                  style={{
                    display: 'block',
                    fontSize: '11px',
                    lineHeight: 1.65,
                    color: '#bcb9b2',
                  }}
                >
                  {item.label}
                </span>

              </div>

            ))}

          </div>



        </div>


        <p>
  You'd still photograph the entire team but commission 24 finished images instead of 40. That's worth considering if you're trying to keep retouching costs down.
        </p>

      </div>



      {/* ====================================
          03 / INDIVIDUAL APPOINTMENT SCHEDULE
      ==================================== */}

      <div
        style={{
          margin: '38px 0',
          paddingTop: '28px',
          borderTop: '1px solid rgba(242,238,227,0.15)',
        }}
      >

        <span
          style={{
            display: 'block',
            marginBottom: '12px',
            fontSize: '10px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#b2a48e',
          }}
        >
          03 / Make better use of the booked time
        </span>

        <h3
          id="corporate-headshot-schedule"
          data-toc="Example staff appointment schedule"
        >
          Give Each Employee an Appointment
          Rather Than a Shoot Date
        </h3>

        <p>
     When I'm photographing an entire team, I'd ideally have the next person ready as I'm finishing with the previous one. Even a few minutes of waiting between employees can eat into a four-hour booking.
       
       </p>

     

        <p>
          Using my four-hour Corporate Team
          Portraits package as an example,
          here’s how I’d organise a morning
          for ten employees who each need
          two finished portraits.
        </p>


        {/* CORPORATE SHOOT CALL SHEET */}

        <div
          style={{
            margin: '28px 0',
            padding: 'clamp(18px, 3vw, 34px)',
            background: '#141414',
            border: '1px solid rgba(242,238,227,0.15)',
            boxSizing: 'border-box',
          }}
        >

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '20px',
              paddingBottom: '24px',
              borderBottom:
                '1px solid rgba(242,238,227,0.15)',
            }}
          >

            <div>

              <span
                style={{
                  display: 'block',
                  marginBottom: '12px',
                  fontSize: '10px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#b2a48e',
                }}
              >
                Example corporate photography call sheet
              </span>

              <h4
                style={{
                  margin: '0 0 10px',
                  fontFamily:
                    "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(30px, 3vw, 42px)',
                  fontWeight: 400,
                  lineHeight: 1.1,
                  color: '#f2eee3',
                }}
              >
                Ten employees. One morning.
              </h4>

              <p
                style={{
                  margin: 0,
                  fontSize: '12px',
                  lineHeight: 1.6,
                  color: '#bcb9b2',
                }}
              >
                On-site photography · One consistent lighting setup
              </p>

            </div>

            <div
              style={{
                padding: '10px 14px',
                border:
                  '1px solid rgba(178,164,142,0.4)',
                fontSize: '11px',
                lineHeight: 1.5,
                color: '#b2a48e',
              }}
            >
              09:00–13:00
            </div>

          </div>


          {/* FOUR-HOUR TIMELINE */}

          <div
            style={{
              display: 'flex',
              height: '30px',
              gap: '3px',
              margin: '28px 0 10px',
              overflow: 'hidden',
            }}
            aria-hidden="true"
          >

            {[
              { minutes: 30, colour: '#62594a' },
              { minutes: 75, colour: '#b2a48e' },
              { minutes: 10, colour: '#444444' },
              { minutes: 75, colour: '#b2a48e' },
              { minutes: 35, colour: '#827969' },
              { minutes: 15, colour: '#62594a' },
            ].map((block, index) => (

              <div
                key={index}
                style={{
                  flex: block.minutes,
                  background: block.colour,
                }}
              />

            ))}

          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '5px',
              fontSize: '10px',
              color: '#bcb9b2',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <span>09:00</span>
            <span>10:00</span>
            <span>11:00</span>
            <span>12:00</span>
            <span>13:00</span>
          </div>


          {/* TIMELINE LEGEND */}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px 18px',
              margin: '22px 0 28px',
            }}
          >

            {[
              { label: 'Setup and pack down', colour: '#62594a' },
              { label: 'Photography', colour: '#b2a48e' },
              { label: 'Break', colour: '#444444' },
              { label: 'Production buffer', colour: '#827969' },
            ].map((item) => (

              <span
                key={item.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  fontSize: '10px',
                  color: '#bcb9b2',
                }}
              >

                <i
                  aria-hidden="true"
                  style={{
                    display: 'block',
                    width: '9px',
                    height: '9px',
                    flexShrink: 0,
                    background: item.colour,
                  }}
                />

                {item.label}

              </span>

            ))}

          </div>


          {/* PRODUCTION SETUP */}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px 20px',
              padding: '18px 16px',
              background: '#211f1b',
              borderLeft: '2px solid #827969',
            }}
          >

            <div>

              <strong
                style={{
                  display: 'block',
                  marginBottom: '5px',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#f2eee3',
                }}
              >
                Equipment setup and lighting tests
              </strong>

              <span
                style={{
                  fontSize: '11px',
                  color: '#bcb9b2',
                }}
              >
                09:00–09:30
              </span>

            </div>

            <span
              style={{
                fontSize: '11px',
                color: '#b2a48e',
              }}
            >
              30 minutes
            </span>

          </div>


          {/* MORNING APPOINTMENTS */}

          <div style={{ margin: '26px 0' }}>

            <span
              style={{
                display: 'block',
                marginBottom: '14px',
                fontSize: '10px',
                letterSpacing: '0.13em',
                textTransform: 'uppercase',
                color: '#b2a48e',
              }}
            >
              Photography block A
            </span>

            <div
              style={{
                width: '100%',
                overflowX: 'auto',
              }}
            >

              <table
                style={{
                  width: '100%',
                  minWidth: '330px',
                  borderCollapse: 'collapse',
                }}
              >

                <thead>

                  <tr>

                    {[
                      'Employee',
                      'Arrive by',
                      'Photography slot',
                    ].map((label) => (

                      <th
                        key={label}
                        scope="col"
                        style={{
                          padding: '12px 8px',
                          borderBottom:
                            '1px solid rgba(242,238,227,0.15)',
                          textAlign: 'left',
                          fontSize: '10px',
                          fontWeight: 500,
                          color: '#b2a48e',
                        }}
                      >
                        {label}
                      </th>

                    ))}

                  </tr>

                </thead>

                <tbody>

                  {[
                    ['Employee 01', '09:25', '09:30–09:45'],
                    ['Employee 02', '09:40', '09:45–10:00'],
                    ['Employee 03', '09:55', '10:00–10:15'],
                    ['Employee 04', '10:10', '10:15–10:30'],
                    ['Employee 05', '10:25', '10:30–10:45'],
                  ].map((employee, index) => (

                    <tr
                      key={employee[0]}
                      style={{
                        background:
                          index % 2 === 0
                            ? '#191919'
                            : 'transparent',
                      }}
                    >

                      {employee.map((value, column) => (

                        <td
                          key={column}
                          style={{
                            padding: '14px 8px',
                            fontSize: '12px',
                            lineHeight: 1.6,
                            color:
                              column === 0
                                ? '#f2eee3'
                                : '#bcb9b2',
                            fontVariantNumeric: 'tabular-nums',
                            borderBottom:
                              '1px solid rgba(242,238,227,0.08)',
                          }}
                        >
                          {value}
                        </td>

                      ))}

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>


          {/* BREAK */}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              padding: '14px 16px',
              background: '#1e1e1e',
              borderLeft: '2px solid #626262',
              fontSize: '12px',
              color: '#bcb9b2',
            }}
          >

            <span>
              Short break and setup review
            </span>

            <span>
              10:45–10:55
            </span>

          </div>


          {/* SECOND APPOINTMENT BLOCK */}

          <div style={{ margin: '26px 0' }}>

            <span
              style={{
                display: 'block',
                marginBottom: '14px',
                fontSize: '10px',
                letterSpacing: '0.13em',
                textTransform: 'uppercase',
                color: '#b2a48e',
              }}
            >
              Photography block B
            </span>

            <div
              style={{
                width: '100%',
                overflowX: 'auto',
              }}
            >

              <table
                style={{
                  width: '100%',
                  minWidth: '330px',
                  borderCollapse: 'collapse',
                }}
              >

                <thead>

                  <tr>

                    {[
                      'Employee',
                      'Arrive by',
                      'Photography slot',
                    ].map((label) => (

                      <th
                        key={label}
                        scope="col"
                        style={{
                          padding: '12px 8px',
                          borderBottom:
                            '1px solid rgba(242,238,227,0.15)',
                          textAlign: 'left',
                          fontSize: '10px',
                          fontWeight: 500,
                          color: '#b2a48e',
                        }}
                      >
                        {label}
                      </th>

                    ))}

                  </tr>

                </thead>

                <tbody>

                  {[
                    ['Employee 06', '10:50', '10:55–11:10'],
                    ['Employee 07', '11:05', '11:10–11:25'],
                    ['Employee 08', '11:20', '11:25–11:40'],
                    ['Employee 09', '11:35', '11:40–11:55'],
                    ['Employee 10', '11:50', '11:55–12:10'],
                  ].map((employee, index) => (

                    <tr
                      key={employee[0]}
                      style={{
                        background:
                          index % 2 === 0
                            ? '#191919'
                            : 'transparent',
                      }}
                    >

                      {employee.map((value, column) => (

                        <td
                          key={column}
                          style={{
                            padding: '14px 8px',
                            fontSize: '12px',
                            lineHeight: 1.6,
                            color:
                              column === 0
                                ? '#f2eee3'
                                : '#bcb9b2',
                            fontVariantNumeric: 'tabular-nums',
                            borderBottom:
                              '1px solid rgba(242,238,227,0.08)',
                          }}
                        >
                          {value}
                        </td>

                      ))}

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>


          {/* BUFFER AND PACK DOWN */}

          {[
            {
              title: 'Catch-up appointments and final checks',
              time: '12:10–12:45',
              duration: '35 minutes',
              colour: '#827969',
            },
            {
              title: 'Pack down and clear the room',
              time: '12:45–13:00',
              duration: '15 minutes',
              colour: '#62594a',
            },
          ].map((slot) => (

            <div
              key={slot.title}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px 20px',
                marginTop: '10px',
                padding: '18px 16px',
                background: '#211f1b',
                borderLeft: `2px solid ${slot.colour}`,
              }}
            >

              <div>

                <strong
                  style={{
                    display: 'block',
                    marginBottom: '5px',
                    fontSize: '13px',
                    fontWeight: 500,
                    lineHeight: 1.6,
                    color: '#f2eee3',
                  }}
                >
                  {slot.title}
                </strong>

                <span
                  style={{
                    fontSize: '11px',
                    color: '#bcb9b2',
                  }}
                >
                  {slot.time}
                </span>

              </div>

              <span
                style={{
                  fontSize: '11px',
                  color: '#b2a48e',
                }}
              >
                {slot.duration}
              </span>

            </div>

          ))}


          {/* SCHEDULE SUMMARY */}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit, minmax(min(100%, 120px), 1fr))',
              gap: '24px',
              marginTop: '28px',
              paddingTop: '25px',
              borderTop:
                '1px solid rgba(242,238,227,0.15)',
            }}
          >

            {[
              {
                value: '15 min',
                label: 'Photography slot per employee',
              },
              {
                value: '35 min',
                label: 'Buffer for delays and additional frames',
              },
              {
                value: '20',
                label: 'Finished retouched portraits',
              },
            ].map((item) => (

              <div key={item.label}>

                <strong
                  style={{
                    display: 'block',
                    marginBottom: '9px',
                    fontFamily:
                      "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(32px, 4vw, 46px)',
                    fontWeight: 400,
                    lineHeight: 1,
                    letterSpacing: '-0.04em',
                    color: '#e5ddcc',
                  }}
                >
                  {item.value}
                </strong>

                <span
                  style={{
                    fontSize: '11px',
                    lineHeight: 1.7,
                    color: '#bcb9b2',
                  }}
                >
                  {item.label}
                </span>

              </div>

            ))}

          </div>


          <p
            style={{
              margin: '24px 0 0',
              paddingTop: '18px',
              borderTop:
                '1px solid rgba(242,238,227,0.15)',
              fontSize: '11px',
              lineHeight: 1.8,
              color: '#bcb9b2',
            }}
          >
            Illustrative four-hour schedule for a
            straightforward corporate headshot session.
            Employees are assumed to arrive dressed
            and prepared. Initial makeup, extensive
            outfit changes and separate executive
            lighting setups may require additional time.
          </p>

        </div>


        <p>
    Notice that I've left 35 minutes towards the end without any scheduled appointments. That gives us some breathing room if someone arrives late or needs longer in front of the camera.
        
        </p>

      </div>



      {/* ====================================
          04 / FUTURE EMPLOYEE PHOTOGRAPHY
      ==================================== */}

      <div
        style={{
          margin: '38px 0',
          paddingTop: '28px',
          borderTop: '1px solid rgba(242,238,227,0.15)',
        }}
      >

        <span
          style={{
            display: 'block',
            marginBottom: '12px',
            fontSize: '10px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#b2a48e',
          }}
        >
          04 / Think beyond the first shoot
        </span>

        <h3
          id="consistent-headshots-new-employees"
          data-toc="Budget for future employee portraits"
        >
          Make It Easy to Photograph New Employees
          Without Reshooting the Entire Team
        </h3>

        <p>
          
     I like to approach corporate headshots with future employees in mind. Something as simple as choosing a backdrop that I can easily source again makes it much easier to maintain a consistent set of portraits as your company grows.

        </p>

 

        {/* REPEATABLE PORTRAIT STANDARD */}

        <div
          style={{
            margin: '28px 0',
            padding: 'clamp(18px, 3vw, 34px)',
            background: '#141414',
            border: '1px solid rgba(242,238,227,0.15)',
          }}
        >

          <span
            style={{
              display: 'block',
              marginBottom: '12px',
              fontSize: '10px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#b2a48e',
            }}
          >
            Corporate portrait consistency
          </span>

          <h4
            style={{
              margin: '0 0 12px',
              fontFamily:
                "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(28px, 3vw, 38px)',
              lineHeight: 1.15,
              fontWeight: 400,
              color: '#f2eee3',
            }}
          >
            Different employees. One visual standard.
          </h4>

          <p
            style={{
              margin: '0 0 26px',
              fontSize: '13px',
              lineHeight: 1.75,
              color: '#bcb9b2',
            }}
          >
            An illustration of how the same
            portrait treatment can be maintained
            across separate photography sessions.
          </p>


          {/* PORTRAIT DIRECTORY ILLUSTRATIONS */}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit, minmax(min(100%, 110px), 1fr))',
              gap: '10px',
            }}
          >

            {[
              {
                name: 'Employee 01',
                skin: '#74513d',
                clothing: '#393a3a',
                newEmployee: false,
              },
              {
                name: 'Employee 02',
                skin: '#996c4e',
                clothing: '#615b53',
                newEmployee: false,
              },
              {
                name: 'Employee 03',
                skin: '#50382b',
                clothing: '#444a4c',
                newEmployee: false,
              },
              {
                name: 'New employee',
                skin: '#80563e',
                clothing: '#50483e',
                newEmployee: true,
              },
            ].map((person, index) => (

              <div
                key={person.name}
                style={{
                  minWidth: 0,
                  padding: '7px',
                  border: person.newEmployee
                    ? '1px dashed #b2a48e'
                    : '1px solid rgba(242,238,227,0.15)',
                }}
              >

                <div
                  style={{
                    width: '100%',
                    aspectRatio: '4 / 5',
                    background: '#a49c8e',
                    overflow: 'hidden',
                  }}
                >

                  <svg
                    viewBox="0 0 120 150"
                    width="100%"
                    height="100%"
                    aria-hidden="true"
                  >

                    <rect
                      width="120"
                      height="150"
                      fill="#a49c8e"
                    />

                    <ellipse
                      cx="60"
                      cy="55"
                      rx="23"
                      ry="29"
                      fill={person.skin}
                    />

                    <path
                      d="M49 77h22v21H49z"
                      fill={person.skin}
                    />

                    {index === 1 || index === 3 ? (

                      <path
                        d="M35 54Q25 15 60 17Q95 17 85 54L79 39Q60 28 42 39Z"
                        fill="#302923"
                      />

                    ) : (

                      <path
                        d="M38 47Q34 24 60 24Q86 24 82 47L77 34H43Z"
                        fill="#302923"
                      />

                    )}

                    <path
                      d="M10 150V124Q10 94 60 94Q110 94 110 124V150Z"
                      fill={person.clothing}
                    />

                    <path
                      d="M48 94L60 114L72 94"
                      fill="#e1dacb"
                    />

                    <path
                      d="M48 53h5M67 53h5M55 70Q60 73 65 70"
                      stroke="#32251e"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      fill="none"
                    />

                    {/* CONSISTENT EYE-LINE GUIDE */}

                    <path
                      d="M0 53H120"
                      stroke="#f2eee3"
                      strokeWidth="0.75"
                      strokeDasharray="4 4"
                      opacity="0.65"
                    />

                  </svg>

                </div>

                <span
                  style={{
                    display: 'block',
                    margin: '10px 0 4px',
                    fontSize: '10px',
                    lineHeight: 1.5,
                    textAlign: 'center',
                    color: person.newEmployee
                      ? '#e5ddcc'
                      : '#bcb9b2',
                  }}
                >
                  {person.name}
                </span>

                <span
                  style={{
                    display: 'block',
                    fontSize: '9px',
                    lineHeight: 1.5,
                    textAlign: 'center',
                    color: '#8f8b82',
                  }}
                >
                  {person.newEmployee
                    ? 'Follow-up session'
                    : 'Original session'}
                </span>

              </div>

            ))}

          </div>


          {/* REPEATABLE PRODUCTION SPECIFICATIONS */}

          <div
            style={{
              marginTop: '28px',
              paddingTop: '24px',
              borderTop:
                '1px solid rgba(242,238,227,0.15)',
            }}
          >

            <span
              style={{
                display: 'block',
                marginBottom: '20px',
                fontSize: '10px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#b2a48e',
              }}
            >
              What to document from the first session
            </span>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
                gap: '12px',
              }}
            >

              {[
                {
                  title: 'Backdrop',
                  description:
                    'Colour, material and distance between the employee and background.',
                  icon: 'backdrop',
                },
                {
                  title: 'Lighting setup',
                  description:
                    'Light positions, modifiers, camera settings and reference photographs.',
                  icon: 'lighting',
                },
                {
                  title: 'Framing and crop',
                  description:
                    'Camera height, composition, eye line and final image dimensions.',
                  icon: 'crop',
                },
                {
                  title: 'Retouching style',
                  description:
                    'Skin texture, colour treatment, contrast and agreed editing references.',
                  icon: 'editing',
                },
              ].map((item) => (

                <div
                  key={item.title}
                  style={{
                    padding: '20px',
                    background: '#191919',
                    border:
                      '1px solid rgba(242,238,227,0.12)',
                    minWidth: 0,
                    boxSizing: 'border-box',
                  }}
                >

                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#b2a48e"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{
                      display: 'block',
                      marginBottom: '16px',
                    }}
                  >

                    {item.icon === 'backdrop' && (

                      <>
                        <rect x="4" y="3" width="16" height="16" />
                        <path d="M2 21V2h20v19M7 22h10" />
                      </>

                    )}

                    {item.icon === 'lighting' && (

                      <>
                        <path d="M9 18h6M10 22h4" />
                        <path d="M8 14a7 7 0 1 1 8 0l-1 2H9z" />
                      </>

                    )}

                    {item.icon === 'crop' && (

                      <>
                        <path d="M6 2v16h16M2 6h16v16" />
                        <path d="m9 15 6-6" />
                      </>

                    )}

                    {item.icon === 'editing' && (

                      <>
                        <path d="M4 6h16M4 12h16M4 18h16" />
                        <circle cx="9" cy="6" r="2" fill="#191919" />
                        <circle cx="15" cy="12" r="2" fill="#191919" />
                        <circle cx="10" cy="18" r="2" fill="#191919" />
                      </>

                    )}

                  </svg>

                  <strong
                    style={{
                      display: 'block',
                      marginBottom: '9px',
                      fontSize: '13px',
                      fontWeight: 500,
                      color: '#f2eee3',
                    }}
                  >
                    {item.title}
                  </strong>

                  <p
                    style={{
                      margin: 0,
                      fontSize: '12px',
                      lineHeight: 1.75,
                      color: '#bcb9b2',
                    }}
                  >
                    {item.description}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>


      </div>
  
     


      {/* ====================================
          05/ BUDGET CALCULATOR
      ==================================== */}

  <h2
  id="professional-headshot-budget-calculator"
  data-toc="Headshot budget calculator"
>
  Calculate Your Professional Headshot Photography Budget
</h2>

<p>
  If you’re working with a particular budget, I’ve put
  together a calculator using my photography rates.
  You can adjust the headcount, add extra portraits
  and set aside money for things like studio hire
  or makeup.
</p>

<p>
  It should give you a useful figure to work with
  before we discuss the shoot.
</p>

<HeadshotBudgetCalculator />


   

      {/* ====================================
          09 / REQUESTING A CORPORATE QUOTE
      ==================================== */}

      <h2
        id="request-corporate-headshot-quote"
        data-toc="Requesting a corporate quote"
      >
        What Should You Include When
        Requesting a Corporate Headshot Quote?
      </h2>



<p>
  If you’re emailing me for a corporate photography quote, you don’t need to
  have every aspect of the shoot figured out. Your headcount, office
  location, preferred dates and a rough idea of where the photographs will
  be used are enough for us to start a conversation.
</p>

<p>
  However, if you’re comparing several photographers or need to get a budget
  approved internally, I’d put together something along these lines.
</p>



      <div className="jpq-step">

        <div className="jpq-brief">

          <div className="jpq-brief-header">

            <div>

              <span className="jpq-eyebrow">
                Sample corporate photography brief
              </span>

              <h4>
                Request for a team headshot quote
              </h4>

            </div>

            <ExpenseIcon name="document" />

          </div>


          <dl className="jpq-brief-fields">

            <div>

              <dt>Company</dt>

              <dd>
                Professional services business
              </dd>

            </div>


            <div>

              <dt>Number of employees</dt>

              <dd>
                10 employees, including
                2 senior executives
              </dd>

            </div>


            <div>

              <dt>Location</dt>

              <dd>
                Company office in Lagos
              </dd>

            </div>


            <div>

              <dt>Portrait style</dt>

              <dd>
                Consistent neutral backdrop,
                natural expressions and
                professional attire
              </dd>

            </div>


            <div>

              <dt>Required photographs</dt>

              <dd>
                Two retouched portraits
                per employee, 20 images
                in total
              </dd>

            </div>


            <div>

              <dt>Image usage</dt>

              <dd>
                Company website, LinkedIn,
                employee profiles and
                corporate communications
              </dd>

            </div>


            <div>

              <dt>File requirements</dt>

              <dd>
                High-resolution and web-ready
                versions, labelled using
                employee names
              </dd>

            </div>


            <div>

              <dt>Delivery deadline</dt>

              <dd>
                Within ten working days
                of the photography session
              </dd>

            </div>


            <div>

              <dt>Proposed budget</dt>

              <dd>
                ₦300,000, subject to
                confirmed production
                requirements
              </dd>

            </div>

          </dl>


          <div className="jpq-brief-request">

            <span className="jpq-eyebrow">
              What I’d request
            </span>

            <p>
              Please confirm your photography
              fee, setup requirements,
              proposed staff schedule,
              additional production expenses,
              delivery timeline and the
              total amount payable.
            </p>

          </div>


          <p className="jpq-source-note">

            Replace these illustrative
            requirements with your company’s
            actual headcount, location,
            budget and delivery deadline.

          </p>

        </div>

      </div>


      <p>
        If you already have portraits
        on your company website, I’d
        send a few of those over as
        well. It helps the photographer
        understand whether you’re
        looking to maintain an existing
        visual style or develop a
        completely different one.
      </p>


      <ArticleCTA
        href={`${SERVICE_URL}#booking`}
        label="Request a professional headshot quote"
      />


    

      {/* ====================================
          7 / FREQUENTLY ASKED QUESTIONS
      ==================================== */}

      <h2
        id="headshot-pricing-faqs"
        data-toc="Frequently asked questions"
      >
        Frequently Asked Questions
      </h2>


      {faqs.map((faq) => (

        <div key={faq.question}>

          <h3>
            {faq.question}
          </h3>

          <p>
            {faq.answer}
          </p>

        </div>

      ))}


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