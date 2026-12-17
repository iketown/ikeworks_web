import { renderToStaticMarkup } from 'react-dom/server'
import { ArrowDown, ArrowUp, ArrowUpRight, InstagramLogo } from '@phosphor-icons/react'

const instagram = 'https://www.instagram.com/brianeichenberger'
const swell = 'https://www.theswellsounds.com/'
const url = 'https://ike.works/'
const title = 'Brian ‘IKE’ Eichenberger | Singer, arranger & musical director'
const description = 'Meet Brian “Ike” Eichenberger, co-founder of The Swell, and follow his path from The Four Freshmen to The Beach Boys.'
const portrait = 'Ike playing guitar onstage at EPCOT'

function Wave() {
  return <svg aria-hidden="true" width="41" height="32" viewBox="0 0 41 32" fill="none" stroke="currentColor" strokeWidth="3.3">
    {[6,15,24].map(y => <path key={y} d={`M1 ${y} q5 -6 13 0 t14 0 t12 0`} />)}
  </svg>
}

function Signature() {
  return <span className="signature inline-block relative">Ike
    <svg aria-hidden="true" className="absolute w-full" viewBox="0 0 86 16" fill="currentColor">
      <path d="M1 11 Q25 0 80 2 Q88 3 82 4 C52 4 20 10 7 15 Q2 15 1 11Z"/>
    </svg>
  </span>
}

function Masthead() {
  return <header className="frame relative flex items-center justify-between">
    <a href="#top" className="brand flex items-center gap-2" aria-label="Ike home">
      <Signature/>
    </a>
    <nav aria-label="Main" className="flex items-center font-semibold gap-5 sm:gap-9 lg:gap-12">
      <a href="#swell">The Swell</a>
      <a href="#story">My story</a>
      <a className="inline-flex items-center gap-2" href={instagram} aria-label="Instagram">
        <InstagramLogo size={21} aria-hidden="true"/><span className="hidden sm:inline">Instagram</span>
      </a>
    </nav>
  </header>
}

function BandLink() {
  return <a className="text-link inline-flex gap-2 items-center font-bold" href={swell}>
    Visit The Swell <ArrowUpRight size={19} aria-hidden="true" weight="bold"/>
  </a>
}

function Stage() {
  return <>
    <div className="stage-hero relative isolate overflow-hidden">
      <img className="spotlight absolute object-cover" src="images/ike-55.webp" width="1920" height="2880"
        srcSet="images/ike-55-small.webp 900w, images/ike-55.webp 1920w"
        sizes="(max-width: 767px) 100vw, (max-width: 1920px) 56vw, 1100px" alt={portrait} fetchPriority="high"/>
      <Masthead/>
      <div className="frame relative">
        <div className="intro">
          <div className="eyebrow flex items-center gap-3 sm:gap-4">Singer <i/> Arranger <i/> Musical director</div>
          <h1>Brian <span>‘IKE’</span><br/>Eichenberger</h1>
          <p>I co-founded <strong>The Swell</strong> with Chris Cron after years on the road with The Four Freshmen and The Beach Boys.</p>
          <a href="#swell" className="button inline-flex items-center gap-5 font-bold rounded-full">
            Meet The Swell <ArrowDown size={18} weight="bold" aria-hidden="true"/>
          </a>
        </div>
      </div>
    </div>
    <section id="swell" className="overflow-hidden">
      <div className="frame grid items-center md:grid-cols-2">
        <div className="project">
          <div className="eyebrow flex items-center gap-4"><Wave/> My current band</div>
          <h2>The Swell</h2>
          <p>Growing up in Minnesota, I wore out a Beach Boys cassette singing along to “Help Me, Rhonda.” Now Chris and I get to sing those songs with a five-piece band, working out the harmonies right down to the last vowel.</p>
          <BandLink/>
        </div>
        <div className="band-photo relative isolate self-end">
          <img className="relative w-full" src="images/swell.webp" width="2000" height="1358" alt="The five members of The Swell"/>
        </div>
      </div>
    </section>
  </>
}

const stories = [
  {
    band:'The Beach Boys', photo:'beach-boys', alt:'Ike with The Beach Boys on stage',
    copy:'I recorded myself singing every part of “Wouldn’t It Be Nice” to audition for Brian Wilson’s band. A year later, in 2015, I joined The Beach Boys’ touring band. I sang the high parts, played bass and guitar, and became musical director in 2023.'
  },
  {
    band:'The Four Freshmen', photo:'freshmen', alt:'The Four Freshmen with their instruments outdoors',
    copy:'I was about 20 when I joined The Four Freshmen. Over 18 years, I sang lead, wrote vocal arrangements and directed the group. That’s where I learned how much listening it takes to make four voices sound like one.'
  }
]

function History() {
  return <section id="story">
    <div className="frame">
      <h2>My story</h2>
      <div className="chapters grid gap-12 lg:gap-20">
        {stories.map(({band, photo, alt, copy}) =>
          <article key={photo}>
            <img src={`images/${photo}.webp`} loading="lazy" className="object-cover w-full" alt={alt}/>
            <div>
              <h3>{band}</h3>
              <p>{copy}</p>
            </div>
          </article>)}
      </div>
    </div>
  </section>
}

function Footer() {
  return <footer className="frame flex flex-wrap gap-5 justify-between items-center">
    <a href={instagram} className="inline-flex items-center gap-2 font-semibold">
      <InstagramLogo size={21} aria-hidden="true"/> @brianeichenberger
    </a>
    <small>Stage photo by @jacobshepherd_</small>
    <a href="#top" className="flex items-center gap-2 font-semibold" aria-label="Back to top">
      <span className="hidden sm:inline">Back to top</span><ArrowUp size={18} aria-hidden="true"/>
    </a>
  </footer>
}

export function render() {
  return '<!doctype html>' + renderToStaticMarkup(
    <html lang="en">
      <head>
        <meta charSet="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>{title}</title>
        <meta name="description" content={description}/>
        <meta name="theme-color" content="#090f16"/>
        <link rel="canonical" href={url}/>
        <link rel="icon" type="image/png" href="icon.png"/>
        <link rel="apple-touch-icon" href="icon.png"/>
        <link rel="preload" as="font" type="font/woff2" href="fonts/newsreader.woff2" crossOrigin="anonymous"/>
        <meta property="og:type" content="website"/>
        <meta property="og:url" content={url}/>
        <meta property="og:title" content={title}/>
        <meta property="og:description" content={description}/>
        <meta property="og:image" content={url + 'share.jpg'}/>
        <meta property="og:image:width" content="1200"/>
        <meta property="og:image:height" content="630"/>
        <meta property="og:image:alt" content={portrait}/>
        <meta name="twitter:card" content="summary_large_image"/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
          '@context':'https://schema.org', '@type':'Person',
          name:'Brian Eichenberger', alternateName:'Ike', url,
          image:url + 'images/ike-55.webp', sameAs:[instagram],
          jobTitle:['Singer','Arranger','Musical director'],
          memberOf:{'@type':'MusicGroup', name:'The Swell', url:swell}
        })}}/>
        <link rel="stylesheet" href="site.css"/>
      </head>
      <body id="top" className="stage">
        <main>
          <Stage/>
          <History/>
        </main>
        <Footer/>
      </body>
    </html>
  )
}
