import Image from 'next/image'
import MuizPortfolioViewer from '@/components/MuizPortfolioViewer'

export const metadata = {
  title: { absolute: 'Double Take | Fashion Editorial by Muiz Thomas' },
  description: 'A Lagos fashion editorial by Muiz Thomas, pairing black tailoring and graphic makeup with the yellow and black lines of a city bus.',
  openGraph: { title: 'Double Take | Muiz Thomas', images: ['https://www.muizthomas.com/images/photography/fashion-editorial/double-take.webp'] }
}

const frames = [
  {
    "src": "/images/photography/fashion-editorial/double-take.webp",
    "alt": "Model in black beside his reflection in the yellow paint of a Lagos bus"
  },
  {
    "src": "/images/photography/fashion-editorial/danfo/danfoconcept1.png",
    "alt": "Close-up of a model with graphic black eye makeup inside a yellow bus"
  },
  {
    "src": "/images/photography/fashion-editorial/danfo/danfoconcept2.png",
    "alt": "Double Take, Lagos fashion portrait, second frame"
  },
  {
    "src": "/images/photography/fashion-editorial/danfo/danfoconcept3.png",
    "alt": "Double Take, Lagos fashion portrait, third frame"
  },
  {
    "src": "/images/photography/fashion-editorial/danfo/danfoconcept4.png",
    "alt": "Model extending his arm along the black stripe on a yellow bus"
  }
]

export default function DoubleTake() {
  return (
    <main className="dt-series">
      <h1 className="dt-sr">Double Take</h1>
      <a className="dt-back" href="/photography/fashion-editorial#fe-work-title">← Fashion &amp; Editorial</a>
      <MuizPortfolioViewer grid="dt-grid" />
      <div className="dt-grid">
        {frames.map(({ src, alt }, i) => (
          <a key={src} className="ep-portfolio-image" href={src} aria-label={'Enlarge ' + alt}>
            <Image src={src} alt={alt} fill priority={i === 0}
              sizes={i === 0 ? '(min-width: 1440px) 1336px, 94vw' : '(max-width: 640px) 94vw, (min-width: 1440px) 665px, 47vw'} />
          </a>
        ))}
      </div>
      <style>{`
        .dt-series{width:min(92vw,1336px);margin:auto;padding:clamp(108px,9vw,144px) 0 7vw;color:#f2efe6}
        .dt-series .dt-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
        .dt-series .dt-back{display:inline-block;margin:0 0 18px;font-size:13px;color:inherit;text-decoration:none;opacity:.82}
        .dt-series .dt-back:hover{text-decoration:underline;text-underline-offset:4px;opacity:1}
        .dt-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
        .dt-grid .ep-portfolio-image{display:block;position:relative;aspect-ratio:4/5;overflow:hidden;cursor:zoom-in}
        .dt-grid .ep-portfolio-image:first-child{grid-column:1/-1;aspect-ratio:16/10}
        .dt-grid .ep-portfolio-image img{object-fit:cover;object-position:50% 50%}
        .dt-grid .ep-portfolio-image:first-child img{object-position:center top}
        .dt-series a:focus-visible{outline:2px solid currentColor;outline-offset:2px}
        @media(max-width:640px){
          .dt-series{width:94vw;padding-top:96px}
          .dt-grid{grid-template-columns:1fr;gap:4px}
          .dt-grid .ep-portfolio-image:first-child{aspect-ratio:1}
        }
      `}</style>
    </main>
  )
}
