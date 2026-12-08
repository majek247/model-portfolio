import BookingForm from '@/components/BookingForm';
import Photo from '@/components/Photo';
import { cat } from '@/lib/portfolio';
import { photographyServices, nutzyImages } from '@/lib/photography';

export function Services({includeModelling=false}:{includeModelling?:boolean}) {
 return <div className="creative-services">{photographyServices.map((s,i)=><a key={s.slug} href={`/photography/${s.slug}`} className="creative-service">{s.slug==='product-photography'?<div className="creative-service-img"><Photo photo={nutzyImages[2]}/></div>:<div className="creative-service-art" aria-hidden="true"><span>0{i+1}</span><i>{i===0?'Fashion.':'Portraits.'}</i></div>}<div><p className="eyebrow">Photography / 0{i+1}</p><h3>{s.title}</h3><p>{s.description}</p><span className="creative-link">Explore service ↗</span></div></a>)}{includeModelling&&<a href="/modelling" className="creative-service"><div className="creative-service-img"><Photo photo={cat}/></div><div><p className="eyebrow">Modelling / 04</p><h3>Modelling services</h3><p>Fashion, commercial campaigns, beauty and lifestyle. View portfolio and digitals.</p><span className="creative-link">Explore modelling ↗</span></div></a>}</div>;
}
export function Process(){return <section className="creative-section shell"><p className="eyebrow">03 / Process</p><h2>From brief to final frame.</h2><div className="creative-process">{[['Brief','We discuss objectives, audience, usage and deliverables.'],['Direction','We agree the concept, moodboard, styling and shot list.'],['Production','We coordinate the shoot and capture the agreed visual direction.'],['Delivery','Selected, edited images are delivered in agreed formats.']].map(([t,d],i)=><div key={t}><p className="eyebrow">0{i+1}</p><h3>{t}</h3><p>{d}</p></div>)}</div></section>}
export function Questions({photographyOnly=false}:{photographyOnly?:boolean}){const faqs=[...(!photographyOnly?[['Can I book you as a model or a photographer?','Yes. These are separate services. Choose the relevant portfolio or specify your requirements in the enquiry.']]:[]),['Where are you based?','I am based in Nigeria, with Lagos as my photography base. Travel for other locations can be discussed.'],['What is included in a photography quote?','The agreed shoot scope, creative direction, image selections, editing and usage terms are detailed in your quote.'],['Do you work with brands and agencies?','Yes. I welcome briefs from brands, agencies and individuals.'],['How soon will I receive the images?','Delivery dates are agreed before the shoot, based on the scope and retouching requirements.'],['How do image usage rights work?','Usage, licensing and any exclusivity are agreed in the project quote.']];return <section className="creative-section shell" id="faq"><p className="eyebrow">02 / Working with me</p><h2>Before we get started.</h2><div className="creative-faq">{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>}
export function Enquiry({
  service,
}: {
  service?: string;
}) {

  const isPortrait =
    service === 'Professional Headshots';

  const isFashion =
    service === 'Fashion & Editorial Photography';

  const isProduct =
    service === 'Product Photography';

  return (
    <section id="booking" className="booking">

      <div className="shell booking-grid">

        <div className="booking-copy">

          <h2 className="eyebrow section-rule">
            Enquiries
          </h2>

          <h3>
            {isPortrait ? (
              <>Let's book your <em>portrait session.</em></>
            ) : isFashion ? (
              <>Let's plan your <em>next shoot.</em></>
            ) : isProduct ? (
              <>Have a product <em>in mind?</em></>
            ) : (
              <>Have something <em>in mind?</em></>
            )}
          </h3>

          <p className="lead">
            {isPortrait
              ? 'Tell me what kind of portraits you need, your preferred dates and where you would like the shoot to take place.'
              : isFashion
                ? 'Tell me about your collection, campaign and the kind of images you want to create.'
                : isProduct
                  ? 'Tell me about your products, campaign requirements and where the images will be used.'
                  : 'Tell me about your project, the dates and the kind of images you need.'}
          </p>

          <div className="booking-note">

            <p className="eyebrow">
              Location and travel
            </p>

            <h4>
              Based in Lagos, Nigeria.
              <br />
              Available for international projects.
            </h4>

          </div>

        </div>

        <div className="booking-right">

          <h3 className="form-title">
            {isPortrait
              ? 'Tell me about your shoot.'
              : 'Tell me about the project.'}
          </h3>

          <BookingForm service={service} />

        </div>

      </div>

    </section>
  );
}
