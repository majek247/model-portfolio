import MuizPortfolioViewer from '../../../../components/MuizPortfolioViewer'
import type { Metadata } from 'next';
import Image from 'next/image';

const base = '/images/photography/313eko';
const parent = '/photography/product-photography';
const title = '313EKO — Crafted Form | Footwear Photography by Muiz Thomas';
const description = 'Explore Crafted Form, a 313EKO footwear photography concept by Muiz Thomas featuring burgundy leather, brass buckles and contemporary Lagos style.';
const images = [{ url: base + '/hero.webp', alt: 'Burgundy 313EKO shoes leaning against travertine in warm sunlight' }];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, type: 'website', images },
  twitter: { card: 'summary_large_image', title, description, images },
};

const overview = [
  ['Objective', 'I wanted people to notice the split toe, the grain of the leather and the small brass buckle before they saw the shoes on someone.'],
  ['Approach', 'I kept the set simple. Pale stone picks up the light, while the brown backdrop brings out the burgundy in the leather.'],
  ['Deliverables', 'Six campaign images, including a hero, two close-ups, overhead and side views, and a frame showing the shoes worn with linen.'],
];
const references = [
  ['grain', 'Raised quill pattern on deep burgundy leather'],
  ['portrait', 'A model in a burgundy knit, seen in profile'],
  ['arch', 'Afternoon shadows across a pale stone arch'],
];
const steps = [
  ['sketch', 'Concept sketches', 'A side view to plan the angle of the toe, heel and strap.'],
  ['lighting', 'Set & lighting', 'A low stone step and light falling across it from one side.'],
  ['material', 'Material study', 'A closer look at where the light catches the raised grain.'],
  ['review', 'Image refinement', 'Matching the burgundy across the close-ups and wider frames.'],
];
const frames = [
  ['pair', 'The pair', 'Two burgundy shoes propped against pale stone blocks'],
  ['grain', 'The leather', 'A close-up of the leather’s raised quill pattern'],
  ['buckle', 'The buckle', 'Brass buckle and stitching on the burgundy strap'],
  ['overhead', 'From above', 'Overhead view of the pair on sunlit stone'],
  ['profile', 'In profile', 'Side view showing the low heel and the line of the sole'],
  ['on-foot', 'On foot', 'Burgundy shoes worn with wide cream linen trousers'],
];

function Photo({ name, alt, sizes }: { name: string; alt: string; sizes: string }) {
  return <Image src={base + '/' + name + '.webp'} alt={alt} fill sizes={sizes} />;
}

export default function CraftedFormPage() {
  return (
    <main id="main" className="eko313">
      <style>{css}</style>
      <section className="ek-hero" aria-labelledby="ek-title">
        <Image src={base + '/hero.webp'} alt={images[0].alt} fill priority sizes="100vw" />
        <div className="ek-wrap">
          <p className="ek-label">Project / 313EKO</p>
          <h1 id="ek-title">Crafted Form</h1>
          <p className="ek-intro">A footwear campaign concept for 313EKO, exploring the details of a handcrafted pair of burgundy shoes and how they’re worn in Lagos.</p>
          <a className="ek-btn" href="#final-images">View campaign <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <section className="ek-wrap ek-row ek-brief" id="ideation" aria-labelledby="ek-brief">
        <div><p className="ek-label">Project overview</p><h2 id="ek-brief">The Brief</h2></div>
        <div className="ek-cols">
          {overview.map(([label, copy]) => (
            <article key={label}><h3>{label}</h3><p>{copy}</p></article>
          ))}
        </div>
      </section>
      <section className="ek-light" aria-labelledby="ek-concept">
        <div className="ek-wrap ek-row">
          <div>
            <p className="ek-label">Concept &amp; materials</p>
            <h2 id="ek-concept">Craft, Texture <br />&amp; Modern Lagos</h2>
            <p>The colour came from the shoes. I carried it through to the model’s knitwear and paired it with the cream tones of linen and sunlit stone.</p>
          </div>
          <div className="ek-refs">
            {references.map(([name, alt]) => (
              <div key={name}><Photo name={name} alt={alt} sizes="(max-width: 720px) 45vw, 23vw" /></div>
            ))}
          </div>
        </div>
      </section>
      <section className="ek-wrap ek-row" id="process" aria-labelledby="ek-plan">
        <div>
          <p className="ek-label">Process</p>
          <h2 id="ek-plan">Shot Planning <br />&amp; Production</h2>
          <p>I planned the sequence around three views of the shoe. How it sits on a shelf, what you see up close and how it looks on foot.</p>
        </div>
        <div className="ek-steps">
          {steps.map(([name, label, copy], i) => (
            <article key={name}>
              <div><Photo name={name} alt="" sizes="(max-width: 900px) 44vw, 17vw" /></div>
              <h3 className="ek-label">0{i + 1} / {label}</h3><p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <MuizPortfolioViewer grid="muiz-project-final" />

      <section className="ek-light ek-final" id="final-images" aria-labelledby="ek-gallery">
        <div className="ek-wrap ek-heading">
          <div><p className="ek-label">Final campaign</p><h2 id="ek-gallery">The Campaign</h2></div>
          <span className="ek-label">Selected work / 06 frames</span>
        </div>
        <div className="ek-grid">
          {frames.map(([name, label, alt], i) => (
            <a data-project-image="true" key={name} href={base + '/' + name + '.webp'} aria-label={label + ' — open full image'}>
              <Photo name={name} alt={alt} sizes="(max-width: 600px) 94vw, (max-width: 960px) 47vw, 32vw" />
              <span>0{i + 1} / {label} ↗</span>
            </a>
          ))}
        </div>
        <p className="ek-note">Concept and art direction by Muiz Thomas. AI-generated visuals for a personal project, uncommissioned by 313EKO.</p>
      </section>
      <section className="ek-cta" aria-labelledby="ek-contact">
        <Photo name="grain" alt="" sizes="100vw" />
        <div className="ek-wrap">
          <p className="ek-label">Let’s create</p>
          <h2 id="ek-contact">Book a Product Campaign</h2>
          <p>Tell me about your product, where the images will appear and when you need them.</p>
          <a className="ek-btn" href={parent + '#booking'}>Enquire now <span aria-hidden="true">↗</span></a>
          <a className="ek-back" href={parent}>← Back to product photography</a>
        </div>
      </section>
    </main>
  );
}

const css = `
.eko313{--paper:#f6efe5;--serif:'Cormorant Garamond','Times New Roman',serif;--line:#39221a30;color:#201712;background:var(--paper);font:400 clamp(15px,1.05vw,18px)/1.55 Inter,Arial,sans-serif}
.eko313 *{box-sizing:border-box}
.eko313 :is(h1,h2,h3,p){margin:0;padding:0;color:inherit}
.eko313 :is(h1,h2,h3){font:400 clamp(38px,3.45vw,73px)/.99 var(--serif);letter-spacing:-.045em}
.eko313 h1{font-size:clamp(68px,6.65vw,144px);margin:22px 0 25px}
.eko313 h3{font-size:clamp(25px,1.85vw,36px);font-weight:600;margin-bottom:12px;letter-spacing:-.03em}
.eko313 a{color:inherit;text-decoration:none}
.eko313 a:focus-visible{outline:3px solid #c29a55;outline-offset:4px}
.eko313 img{display:block;object-fit:cover}
.eko313 section[id]{scroll-margin-top:100px}
.eko313 .ek-wrap{width:min(84%,1536px);margin-inline:auto;position:relative}
.eko313 .ek-light{background:#fcf8f1}
.eko313 .ek-label,.eko313 .ek-btn{font:500 clamp(10px,.7vw,13px)/1.55 Inter,Arial,sans-serif;letter-spacing:.21em;text-transform:uppercase}
.eko313 .ek-label{margin-bottom:16px}
.eko313 .ek-hero,.eko313 .ek-cta{position:relative;background:#30150e;color:#fff9ee;isolation:isolate}
.eko313 :is(.ek-hero,.ek-cta)>img{z-index:-2}
.eko313 :is(.ek-hero,.ek-cta)::before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#1b0b06ab,transparent 58%),linear-gradient(#16080255,transparent 28%)}
.eko313 .ek-hero{min-height:max(570px,49vw);display:grid;align-items:center;padding:clamp(125px,9vw,210px) 0 60px}
.eko313 .ek-hero>img{object-position:64% 50%}
.eko313 .ek-intro{max-width:min(36%,420px);font-size:clamp(16px,1.18vw,22px);line-height:1.55}
.eko313 .ek-btn{margin-top:30px;display:inline-flex;align-items:center;justify-content:space-between;gap:34px;border:1px solid #f7ede4bb;padding:13px 24px;letter-spacing:.14em;min-height:49px}
.eko313 .ek-btn span{font:400 23px/1 Arial}
.eko313 .ek-btn:hover{color:#24160c;background:var(--paper)}
.eko313 .ek-row{display:grid;grid-template-columns:24% minmax(0,1fr);gap:4%;padding-block:clamp(50px,4.5vw,96px);align-items:start}
.eko313 .ek-row h2::after{content:'';display:block;width:62px;height:2px;background:#be9857;margin:24px 0}
.eko313 .ek-brief h2::after{margin-bottom:0}
.eko313 :is(.ek-cols,.ek-refs,.ek-steps,.ek-grid){display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
.eko313 .ek-cols article{padding-inline:clamp(18px,2vw,46px)}
.eko313 .ek-cols article+article{border-left:1px solid var(--line)}
.eko313 .ek-cols article:first-child{padding-left:0}
.eko313 .ek-cols article:last-child{padding-right:0}
.eko313 .ek-refs{gap:12px;align-self:stretch}
.eko313 :is(.ek-refs>div,.ek-steps article>div,.ek-grid a){position:relative;overflow:hidden;background:#dac7b4}
.eko313 .ek-refs>div{min-height:clamp(220px,18vw,380px)}
.eko313 .ek-steps{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.eko313 .ek-steps article>div{aspect-ratio:1.35;border-radius:5px}
.eko313 .ek-steps .ek-label{margin:15px 0 7px;font-size:clamp(10px,.67vw,12px);letter-spacing:.1em}
.eko313 .ek-steps p{font-size:.91em;line-height:1.5}
.eko313 .ek-final{padding-block:clamp(48px,4vw,85px) 32px}
.eko313 .ek-heading{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:30px}
.eko313 .ek-heading>span{margin-bottom:4px}
.eko313 .ek-grid{width:min(94%,1740px);margin:auto;gap:9px}
.eko313 .ek-grid a{aspect-ratio:1.5}
.eko313 .ek-grid span{position:absolute;inset:auto 0 0;padding:45px 16px 14px;color:white;background:linear-gradient(transparent,#180901aa);font-size:13px;opacity:0}
.eko313 .ek-grid a:is(:focus-visible,:hover) span{opacity:1}
.eko313 .ek-note{width:min(94%,1740px);margin:18px auto 0;font-size:12px;color:#6c6055}
.eko313 .ek-cta{text-align:center;padding:clamp(55px,5vw,110px) 0;border-bottom:1px solid #ffffff33}
.eko313 .ek-cta::before{background:linear-gradient(90deg,#140704ed,#210c09c9 55%,#260a0759)}
.eko313 .ek-cta h2{font-size:clamp(42px,4.2vw,90px);text-wrap:balance}
.eko313 .ek-cta h2+p{max-width:44ch;margin:18px auto 0}
.eko313 .ek-cta .ek-btn{background:var(--paper);color:#21150e;min-width:210px}
.eko313 .ek-cta .ek-btn:hover{background:#e5c89a}
.eko313 .ek-back{display:block;width:fit-content;margin:20px auto 0;font-size:13px;border-bottom:1px solid #fff8}
@media(prefers-reduced-motion:no-preference){
  .eko313 .ek-grid img,.eko313 .ek-grid span,.eko313 .ek-btn{transition:transform .45s,opacity .25s,background-color .25s,color .25s}
  .eko313 .ek-grid a:hover img{transform:scale(1.04)}
}
@media(max-width:1100px){
  .eko313 .ek-wrap{width:90%}
  .eko313 .ek-row{grid-template-columns:1fr;gap:30px}
  .eko313 .ek-row>div:first-child p:last-child{max-width:62ch}
  .eko313 .ek-row h2 br{display:none}
  .eko313 .ek-row h2::after{margin:18px 0}
  .eko313 .ek-refs>div{min-height:0;aspect-ratio:1.1}
  .eko313 .ek-hero>img{object-position:57% center}
  .eko313 .ek-intro{max-width:38%}
}
@media(max-width:960px){
  .eko313 .ek-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .eko313 .ek-steps{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:28px}
}
@media(max-width:800px){
  .eko313 .ek-hero{display:block;min-height:0;padding:0 0 44px;background:#251008}
  .eko313 .ek-hero>img{position:relative!important;width:100%!important;height:clamp(380px,100vw,600px)!important;object-position:81% 50%}
  .eko313 .ek-hero::before{height:clamp(380px,100vw,600px);background:linear-gradient(#17080091,transparent 25%,transparent 86%,#251008)}
  .eko313 .ek-hero .ek-wrap{padding-top:14px}
  .eko313 h1{font-size:clamp(48px,12vw,80px);margin:14px 0 18px}
  .eko313 .ek-intro{max-width:46ch}
  .eko313 .ek-cols{grid-template-columns:1fr}
  .eko313 .ek-cols article{padding:0 0 20px}
  .eko313 .ek-cols article+article{border:0;border-top:1px solid var(--line);padding-top:22px}
  .eko313 .ek-cols article:last-child{padding-bottom:0}
  .eko313 .ek-brief{gap:6px}
  .eko313 .ek-refs{gap:6px}
  .eko313 .ek-heading>span{display:none}
}
@media(max-width:600px){
  .eko313 .ek-grid{grid-template-columns:1fr;width:90%}
  .eko313 .ek-note{width:90%}
  .eko313 .ek-steps{column-gap:12px}
  .eko313 .ek-steps .ek-label{letter-spacing:.05em}
  .eko313 .ek-refs>div{aspect-ratio:.7}
  .eko313 .ek-row{padding-block:40px}
  .eko313 .ek-label{letter-spacing:.16em}
}
`;
