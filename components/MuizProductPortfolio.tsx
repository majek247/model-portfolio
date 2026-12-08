import Image from 'next/image'
import MuizPortfolioViewer from './MuizPortfolioViewer'

type Project = { slug: string; title: string; cover: { src: string; alt: string } }
type Shot = { src: string; alt: string; ratio: number; wide: boolean; slug?: string }
const rows: Shot[][] = [
  [
    {
      "src": "/images/photography/product-portfolio/portrait-01.png",
      "alt": "ReelFruit dried mango framed by mango skin on blue",
      "ratio": 0.8,
      "wide": false
    },
    {
      "src": "/images/photography/product-portfolio/portrait-02.png",
      "alt": "ReelFruit mango pouch surrounded by mango slices and a splash of juice",
      "ratio": 0.8,
      "wide": false
    },
    {
      "slug": "nutzy-ayo",
      "src": "/images/photography/nutzy-ayo/01.webp",
      "ratio": 1.7777777777777777,
      "wide": true,
      "alt": "nutzy-ayo"
    }
  ],
  [
    {
      "src": "/images/photography/product-portfolio/landscape-01.png",
      "alt": "Product photography by Muiz Thomas, landscape 1",
      "ratio": 1.672,
      "wide": true
    },
    {
      "src": "/images/photography/product-portfolio/portrait-03.png",
      "alt": "Sosa orange fruit drink against torn coral paper and fresh oranges",
      "ratio": 0.8,
      "wide": false
    },
    {
      "src": "/images/photography/product-portfolio/portrait-04.png",
      "alt": "Product photography by Muiz Thomas, portrait 4",
      "ratio": 0.8,
      "wide": false
    }
  ],
  [
    {
      "src": "/images/photography/product-portfolio/landscape-02.png",
      "alt": "Product photography by Muiz Thomas, landscape 2",
      "ratio": 1.672,
      "wide": true
    }
  ],
  [
    {
      "slug": "dove-skin-as-canvas",
      "src": "/images/photography/dove-skin-as-canvas/modelwings.png",
      "ratio": 0.8,
      "wide": false,
      "alt": "dove-skin-as-canvas"
    },
    {
      "src": "/images/photography/product-portfolio/portrait-06.png",
      "alt": "Product photography by Muiz Thomas, portrait 6",
      "ratio": 0.8,
      "wide": false
    },
    {
      "slug": "313eko",
      "src": "/images/photography/313eko/hero.webp",
      "ratio": 2,
      "wide": true,
      "alt": "313eko"
    }
  ],
  [
    {
      "src": "/images/photography/product-portfolio/landscape-03.png",
      "alt": "Product photography by Muiz Thomas, landscape 3",
      "ratio": 1.672,
      "wide": true
    },
    {
      "src": "/images/photography/product-portfolio/portrait-07.png",
      "alt": "Product photography by Muiz Thomas, portrait 7",
      "ratio": 0.8,
      "wide": false
    },
    {
      "src": "/images/photography/product-portfolio/portrait-08.png",
      "alt": "Product photography by Muiz Thomas, portrait 8",
      "ratio": 0.8,
      "wide": false
    }
  ],
  [
    {
      "src": "/images/photography/product-portfolio/portrait-11.png",
      "alt": "Product photography by Muiz Thomas, portrait 11",
      "ratio": 0.8,
      "wide": false
    },
    {
      "src": "/images/photography/product-portfolio/portrait-12.png",
      "alt": "Product photography by Muiz Thomas, portrait 12",
      "ratio": 0.8,
      "wide": false
    }
  ]
]

export default function MuizProductPortfolio({projects, pageUrl}: {projects: readonly Project[]; pageUrl:string}) {
  return (
    <section id="work" className="fe-wrap fe-work" aria-labelledby="fe-work-title">
      <div className="fe-section-heading">
        <p className="eyebrow">01 / Featured work</p>
        <h2 id="fe-work-title" className="fe-section-title">Product Photography Portfolio.</h2>
        <p className="fe-section-description" style={{maxWidth:1100}}>
          From food and drinks to skincare and footwear, here’s a selection of my product photography and creative campaign concepts.
        </p>
      </div>
      <MuizPortfolioViewer grid="muiz-product-grid" />
      <div className="muiz-product-grid">
        {rows.map((row, ri) => (
          <div key={ri} className="mp-row">
            {row.map(shot => {
              const project = shot.slug ? projects.find(p => p.slug === shot.slug) : undefined
              const src = project?.cover.src || shot.src
              const alt = project?.cover.alt || shot.alt
              return (
                <div key={src} className={'mp-cell' + (shot.wide || row.length === 1 ? ' mp-wide' : '')}
                  style={{flexGrow:shot.ratio, aspectRatio:String(shot.ratio)}}>
                  <a className="ep-portfolio-image" href={src} aria-label={'Enlarge ' + alt}>
                    <Image src={src} alt={alt} fill sizes={row.length === 1 ? '100vw' : shot.wide ? '(max-width:700px) 100vw, 54vw' : row.length === 2 ? '50vw' : '(max-width:700px) 50vw, 26vw'}
                      style={{objectFit:'cover',objectPosition:shot.slug === 'nutzy-ayo' ? '50% 47%' : 'center'}} />
                  </a>
                  {project && <a className="mp-series" href={pageUrl + '/' + project.slug}>
                    <span>{project.title}</span><small>View series <span aria-hidden="true">↗</span></small>
                  </a>}
                </div>
              )
            })}
          </div>
        ))}
      </div>
      <style>{`
        .muiz-product-grid,.muiz-product-grid .mp-row{display:flex;width:100%;gap:8px;min-width:0}
        .muiz-product-grid{flex-direction:column;margin-top:35px}
        .muiz-product-grid .mp-row{align-items:flex-start}
        .muiz-product-grid .mp-cell{position:relative;flex-basis:0;min-width:0;background:#101010;isolation:isolate}
        .muiz-product-grid .ep-portfolio-image{position:absolute;inset:0;display:block;cursor:zoom-in;overflow:hidden}
        .muiz-product-grid .mp-series{position:absolute;inset:auto 0 0;display:flex;flex-direction:column;align-items:flex-start;gap:5px;padding:clamp(10px,1.5vw,26px);color:#fff;text-decoration:none;background:linear-gradient(transparent,rgba(0,0,0,.8));font-size:clamp(14px,1.2vw,22px);line-height:1.25}
        .muiz-product-grid .mp-series small{font-size:12px;letter-spacing:.02em}
        .muiz-product-grid .mp-series:hover small{text-decoration:underline;text-underline-offset:3px}
        .muiz-product-grid a:focus-visible{outline:2px solid white;outline-offset:-3px}
        @media(hover:hover){.muiz-product-grid .ep-portfolio-image:hover img{opacity:.88}}
        @media(prefers-reduced-motion:no-preference){.muiz-product-grid img{transition:opacity .25s ease}}
        @media(max-width:1000px){.muiz-product-grid,.muiz-product-grid .mp-row{gap:6px}}
        @media(max-width:700px){
          .muiz-product-grid{margin-top:25px}
          .muiz-product-grid .mp-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
          .muiz-product-grid .mp-cell{width:100%}
          .muiz-product-grid .mp-row:not(:has(.mp-wide)) .mp-cell:nth-child(3),.muiz-product-grid .mp-wide{grid-column:1/-1}
        }
      `}</style>
    </section>
  )
}
