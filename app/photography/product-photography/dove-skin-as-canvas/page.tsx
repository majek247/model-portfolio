import MuizPortfolioViewer from '../../../../components/MuizPortfolioViewer'
import type { Metadata } from 'next';
import Image from 'next/image';

const title = 'Dove Skincare Product Photography | Muiz Thomas';
const description = 'A creative skincare photography project for Dove Body Love, featuring beauty portraits, lotion texture studies, product styling and campaign imagery.';



export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title, description, type: 'website',
    images: [{ url: '/images/photography/dove-skin-as-canvas/hero.webp', width: 1881, height: 836, alt: 'White lotion wings across the model’s shoulders' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/photography/dove-skin-as-canvas/hero.webp'] },
};

export default function DoveSkinAsCanvasPage() {
  return (
    <main id="main" className="dsc">
      <style>{styles}</style>
      <section className="hero" aria-labelledby="dove-heading">
        <Image unoptimized src="/images/photography/dove-skin-as-canvas/hero.webp" alt="Two wings painted in white lotion across the shoulder blades" width={1881} height={836} loading="eager" />
        <div className="wrap">
          <div className="lead">
            <a className="back" href="/photography/product-photography">← Product photography</a>
            <p className="tag">Project / Dove</p>
            <h1 id="dove-heading">Skin as Canvas</h1>
            <p className="intro">What if the little gold bird on a Dove bottle could spread its wings across someone’s back?</p>
            <nav className="jump" aria-label="Project sections">
              <a href="#ideation">Ideation</a><span aria-hidden="true">/</span>
              <a href="#process">Process</a><span aria-hidden="true">/</span>
              <a href="#final-images">Final images</a>
            </nav>
          </div>
        </div>
      </section>
      <section className="wrap brief" id="ideation" aria-label="Project overview">
        <article>
          <p className="tag">01 / Objective</p>
          <h2>The Brief</h2>
          <p>Could you recognise a Dove campaign without seeing the bottle? That was the question behind this project, and the little gold bird on the packaging felt like a natural starting point.</p>
          <div className="ref"><Image unoptimized src="/images/photography/dove-skin-as-canvas/bottle.webp" alt="Dove Body Love Essential Care Body Lotion for Dry Skin, 400 ml" width={200} height={540} loading="lazy" /><div><small>Product reference</small>Dove Body Love Essential Care<br />Body Lotion for Dry Skin, 400 ml</div></div>
        </article>
        <article>
          <p className="tag">02 / Big idea</p>
          <h2>The Concept</h2>
          <p>Each stroke of white lotion forms a feather. Two wings take shape along the curve of the model's shoulders. Then she smooths the lotion into her arm, as she would after a shower.</p>
        </article>
        <article>
          <p className="tag">03 / Development</p>
          <h2>My Process</h2>
          <ol>
            <li>Research &amp; concept development</li>
            <li>Moodboarding &amp; visual references</li>
            <li>Composition &amp; production planning</li>
            <li>Image development &amp; refinement</li>
          </ol>
        </article>
      </section>
      <section className="wrap plan" id="process" aria-label="Creative process">
        <article>
          <p className="tag">04 / Visual research</p>
          <h2>Moodboard</h2>
          <p>I paired ivory fabric and deep brown skin with the navy and gold of the bottle. A single white feather gave me the shape for each brushstroke.</p>
          <a className="study" href="/images/photography/dove-skin-as-canvas/moodboard.webp" target="_blank" rel="noopener noreferrer"><Image unoptimized src="/images/photography/dove-skin-as-canvas/moodboard.webp" alt="Portrait, ivory fabric, white feather, lotion and navy and gold colour samples" width={1536} height={1024} loading="lazy" /></a>
        </article>
        <article>
          <p className="tag">05 / Shot planning</p>
          <h2>Concept Sketches</h2>
          <p>I saved the full wings for frame four. Up close, the first few strokes could be anything. Pulling back reveals how the feathers fit together.</p>
          <a className="study" href="/images/photography/dove-skin-as-canvas/dovesketchritual.png" target="_blank" rel="noopener noreferrer"><Image unoptimized src="/images/photography/dove-skin-as-canvas/dovesketchritual.png" alt="An open sketchbook with six pencil studies for the Dove campaign" width={1586} height={992} loading="lazy" /></a>
        </article>
      </section>
      <MuizPortfolioViewer grid="muiz-project-final" />

      <section className="wrap final" id="final-images" aria-labelledby="dove-gallery">
        <p className="tag">06 / Final images</p>
        <h2 id="dove-gallery">Bringing the Concept to Life</h2>
        <p>A six-image series covering the model, lotion application, product texture, the finished wings and a standalone product shot.</p>
        <div className="grid">
          <a data-project-image="true" className="shot" href="/images/photography/dove-skin-as-canvas/modelcanvas.png"><Image unoptimized src="/images/photography/dove-skin-as-canvas/modelcanvas.png" alt="Portrait of a woman in ivory looking over her shoulder" width={619} height={619} loading="lazy" /><span>01 / The Canvas</span></a>
          <a data-project-image="true" className="shot" href="/images/photography/dove-skin-as-canvas/modelfirststroke.png"><Image unoptimized src="/images/photography/dove-skin-as-canvas/modelfirststroke.png" alt="A flat brush draws a stripe of white lotion over a shoulder" width={619} height={619} loading="lazy" /><span>02 / The First Stroke</span></a>
          <a data-project-image="true" className="shot" href="/images/photography/dove-skin-as-canvas/modeldetails.png"><Image unoptimized src="/images/photography/dove-skin-as-canvas/modeldetails.png" alt="Fine ridges in overlapping strokes of lotion on brown skin" width={619} height={619} loading="lazy" /><span>03 / The Details</span></a>
          <a data-project-image="true" className="shot" href="/images/photography/dove-skin-as-canvas/modelwings.png"><Image unoptimized src="/images/photography/dove-skin-as-canvas/modelwings.png" alt="Two wings painted in white lotion across the shoulder blades" width={1000} height={836} loading="lazy" /><span>04 / The Wings</span></a>
          <a data-project-image="true" className="shot" href="/images/photography/dove-skin-as-canvas/newmodelritual.png"><Image unoptimized src="/images/photography/dove-skin-as-canvas/newmodelritual.png" alt="The model massages the lotion into her shoulder" width={619} height={619} loading="lazy" /><span>05 / The Ritual</span></a>
          <a data-project-image="true" className="shot" href="/images/photography/dove-skin-as-canvas/product.webp"><Image unoptimized src="/images/photography/dove-skin-as-canvas/product.webp" alt="Dove Essential Care lotion beside a feather-shaped swipe on warm stone" width={1448} height={1086} loading="lazy" /><span>06 / The Product</span></a>
        </div>
  
   
      </section>
      <section className="cta" aria-labelledby="dove-enquiry">
        <div className="wrap end">
          <div>
            <h2 id="dove-enquiry">Planning your next product campaign?</h2>
            <p>From developing the initial concept and planning individual shots to creating campaign imagery for your website, social channels and advertising, I can help bring the different pieces together.</p>
          </div>
          <div className="actions">
            <a className="button" href="/photography/product-photography#booking">Enquire about a shoot ↗</a>
            <a className="return" href="/photography/product-photography">← Back to product photography</a>
          </div>
        </div>
      </section>
    </main>
  );
}

// The portfolio root layout supplies the header, footer and fonts.
const styles = `
.dsc{--paper:#f6f2e9;--ink:#271b15;--rule:#39241738;--serif:'Cormorant Garamond','Times New Roman',serif;background:var(--paper);color:var(--ink);font:400 clamp(15px,1.09vw,18px)/1.65 Inter,Arial,sans-serif}
.dsc *{box-sizing:border-box}
.dsc :is(h1,h2,p,figure,ol){margin:0;padding:0;color:inherit}
.dsc :is(h1,h2){font:400 clamp(40px,3.8vw,74px)/1.02 var(--serif);letter-spacing:-.047em;text-wrap:balance}
.dsc a{color:inherit;text-decoration:none}
.dsc a:focus-visible{outline:3px solid #ba9347;outline-offset:4px}
.dsc img{display:block;width:100%;height:auto;max-width:none}
.dsc [id]{scroll-margin-top:110px}
.dsc .wrap{width:min(80%,1500px);margin:auto}
.dsc .tag,.dsc .jump{font:500 10px/1.5 Inter,Arial,sans-serif;letter-spacing:.19em;text-transform:uppercase}
.dsc .tag{margin-bottom:18px}
.dsc .hero{position:relative;isolation:isolate;background:#29120c;color:#fffaf0;display:grid;min-height:clamp(630px,49vw,970px);align-items:center}

.dsc .hero>img{
  position:absolute;
  inset:0;
  height:100%;
  object-fit:cover;
  object-position:68% center;
  z-index:-2;
}

@media(min-width:1001px){
  .dsc .hero{
    overflow:hidden;
    background:linear-gradient(
      105deg,
      #210e08 0%,
      #32140a 48%,
      #512311 100%
    );
  }

  .dsc .hero>img{
    inset:auto 0 0 auto;
    width:100%;
    height:92%;
    object-fit:cover;
    object-position:74% center;
    -webkit-mask-image:linear-gradient(
      to bottom,
      transparent 0%,
      black 9%,
      black 100%
    );
    mask-image:linear-gradient(
      to bottom,
      transparent 0%,
      black 9%,
      black 100%
    );
  }

  .dsc .hero .wrap{
    width:min(78%,1500px);
  }
}

.dsc .hero:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#17070487,transparent 62%);z-index:-1}
.dsc .lead{padding:125px 0 70px}
.dsc .back{display:inline-block;font-size:13px;border-bottom:1px solid #ffffff70;margin-bottom:52px}
.dsc h1{font-size:clamp(56px,6.15vw,128px);line-height:.98;letter-spacing:-.055em}
.dsc .intro{max-width:min(41%,480px);margin-top:25px;font-size:1.06em}
.dsc .jump{display:flex;align-items:center;gap:20px;margin-top:42px}
.dsc .jump span{opacity:.52}
.dsc .jump a:hover,.dsc .back:hover,.dsc .return:hover{text-decoration:underline;text-underline-offset:5px}
.dsc .brief{display:grid;grid-template-columns:1fr 1fr 1.05fr;gap:4%;padding-block:clamp(66px,6vw,108px)}
.dsc .brief h2,.dsc .plan h2,.dsc .final h2{margin-bottom:20px}

.dsc .brief ol{
  list-style:none;
  counter-reset:stage;
  display:flex;
  flex-direction:column;
  gap:10px;
  margin:30px 0 0;
  padding:0;
}

.dsc .brief ol li{
  counter-increment:stage;
  display:grid;
  grid-template-columns:43px 1fr;
  align-items:center;
  column-gap:25px;
  position:relative;
  background:#ebe5d8;
  border:none;
  border-radius:6px;
  padding:12px 15px;
  min-height:60px;
  font-family:Inter,Arial,sans-serif;
  font-size:clamp(14px,.85vw,17px);
  font-weight:400;
  line-height:1.5;
  letter-spacing:0;
  color:#271b15;
}

.dsc .brief ol li::before{
  content:counter(stage,decimal-leading-zero);
  display:flex;
  align-items:center;
  justify-content:center;
  width:43px;
  height:35px;
  background:#101010;
  color:#f6f2e9;
  border-radius:4px;
  font-size:13px;
  font-weight:500;
  letter-spacing:.02em;
  line-height:1;
  font-variant-numeric:tabular-nums;
}

.dsc .brief ol li::after{
  content:"";
  position:absolute;
  left:70px;
  top:50%;
  transform:translateY(-50%);
  width:1px;
  height:25px;
  background:rgba(39,27,21,.25);
}

@media(max-width:740px){
  .dsc .brief ol{
    margin-top:24px;
    gap:9px;
  }

  .dsc .brief ol li{
    grid-template-columns:38px 1fr;
    column-gap:22px;
    padding:11px 12px;
    min-height:56px;
    font-size:14px;
  }

  .dsc .brief ol li::before{
    width:38px;
    height:33px;
    font-size:12px;
  }

  .dsc .brief ol li::after{
    left:61px;
    height:23px;
  }
}

.dsc .plan{display:grid;grid-template-columns:1fr 1fr;gap:4%;border-top:1px solid var(--rule);padding-block:clamp(55px,5.5vw,100px)}
.dsc .plan article{display:flex;flex-direction:column}
.dsc .plan p:last-of-type{margin-bottom:32px;max-width:56ch}
.dsc .plan a{display:block;margin-top:auto}
.dsc .plan img{aspect-ratio:1.55;object-fit:cover}
.dsc .ref{display:flex;align-items:center;gap:20px;margin-top:22px;font-size:13px;line-height:1.55}
.dsc .ref img{width:35px;mix-blend-mode:multiply}
.dsc .ref small{display:block;font-size:10px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:4px}
.dsc .final{border-top:1px solid var(--rule);padding-block:clamp(60px,6vw,112px)}
.dsc .final h2{font-size:clamp(46px,5vw,90px)}
.dsc .grid{display:grid;grid-template-columns:repeat(12,1fr);gap:10px;margin:38px 0 20px}
.dsc .shot{position:relative;overflow:hidden;display:block;background:#452919;grid-column:span 4;aspect-ratio:1}
.dsc .shot:nth-child(4){grid-column:span 5;aspect-ratio:auto}
.dsc .shot:nth-child(5){grid-column:span 3;aspect-ratio:auto}
.dsc .shot:nth-child(6){aspect-ratio:1.11}
.dsc .shot img{position:absolute;height:100%;object-fit:cover;transition:transform .6s}
.dsc .shot:nth-child(5) img{object-position:60% center}
.dsc .shot span{position:absolute;inset:auto 0 0;padding:56px 16px 13px;color:white;background:linear-gradient(transparent,#140a037d);font-size:13px}
.dsc .shot span:after{content:'↗';float:right}
@media(prefers-reduced-motion:no-preference){.dsc .shot:hover img{transform:scale(1.035)}}
.dsc .credit{font-size:12px;color:#695c52}
.dsc .cta{background:#101010;color:var(--paper)}
.dsc .end{display:flex;gap:45px;justify-content:space-between;align-items:center;border-bottom:1px solid #ffffff38;padding-block:clamp(64px,6vw,112px)}
.dsc .end h2{font-size:clamp(36px,3.55vw,68px);margin-bottom:18px}
.dsc .end p{max-width:72ch;color:#dedad1}
.dsc .actions{display:grid;gap:16px;justify-items:start;flex:none;font-size:14px}
.dsc .button{background:var(--paper);color:#111;padding:16px 24px}
.dsc .button:hover{background:#e3ceab}
.dsc .return{border-bottom:1px solid #ffffff70;padding-bottom:3px}
@media(max-width:1000px){.dsc .wrap{width:88%}.dsc .brief{grid-template-columns:1fr 1fr;row-gap:38px}.dsc .brief article:last-child{grid-column:1/-1}.dsc .intro{max-width:45%}.dsc .hero>img{object-position:48% center}.dsc .hero:after{background:linear-gradient(90deg,#180600af,transparent 80%)}}
@media(max-width:740px){
.dsc .hero{display:block;min-height:0;background:#220e08}
.dsc .hero>img{position:relative;width:100%;height:100vw;max-height:560px;object-position:96% center}
.dsc .hero:after{background:linear-gradient(transparent 65%,#220e08);height:min(100vw,560px)}
.dsc .lead{padding:0 0 48px;margin-top:-48px;position:relative}
.dsc .back{margin-bottom:26px}
.dsc h1{font-size:clamp(48px,12.2vw,77px)}
.dsc .intro{max-width:none;margin-top:18px}
.dsc .jump{font-size:9px;gap:12px;margin-top:28px;letter-spacing:.12em}
.dsc .brief,.dsc .plan{grid-template-columns:1fr;gap:46px;padding-block:50px}
.dsc .tag{margin-bottom:13px}
.dsc .plan p:last-of-type{margin-bottom:20px}
.dsc .final{padding-block:48px}
.dsc .grid{grid-template-columns:1fr 1fr;gap:6px;margin:25px 0 14px}
.dsc .grid .shot{grid-column:span 1;aspect-ratio:4/5}
.dsc .grid .shot:is(:first-child,:nth-child(4),:nth-child(5),:nth-child(6)){grid-column:1/-1;aspect-ratio:1.2}
.dsc .grid .shot:first-child,.dsc .grid .shot:nth-child(5){aspect-ratio:1}
.dsc .grid .shot:last-child{aspect-ratio:4/3}
.dsc .shot span{font-size:11px;padding:36px 9px 9px}
.dsc .end{display:grid;gap:28px;padding-block:52px}
}
`;
