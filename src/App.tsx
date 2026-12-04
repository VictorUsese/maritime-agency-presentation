import { useState, type FormEvent } from 'react'
import { Anchor, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Compass, Container, Globe2, Menu, ShieldCheck, Ship, Waves, X } from 'lucide-react'

type Concept = 'a' | 'b' | 'c'
const concepts = {
  a: { title: 'Corporate Maritime', short: 'Built on trust. Driven by the tide.', subtitle: 'A considered corporate presence for an agency that keeps global trade moving.', image: 'photo-1500375592092-40eb2168fd21', theme: 'corporate', kicker: 'YOUR PARTNER IN PORT', headline: <>Steady hands.<br/><em>Seamless</em> passages.</>, intro: 'From first port call to final departure, we bring clarity, care and dependable coordination to every vessel movement.', cta: 'Explore our services', index: '01' },
  b: { title: 'Modern Maritime Logistics', short: 'Connected operations. Clear horizons.', subtitle: 'A technology-forward logistics experience designed for a world in motion.', image: 'photo-1498623116890-37e912163d5d', theme: 'modern', kicker: 'OPERATIONS, IN MOTION', headline: <>The port is only<br/>the <em>beginning.</em></>, intro: 'One connected partner for port calls, cargo coordination and the details that keep your operation moving.', cta: 'See how we work', index: '02' },
  c: { title: 'Premium Marine Services', short: 'Precision at every point of call.', subtitle: 'An elevated service identity shaped by discretion, detail and confidence.', image: 'photo-1516321318423-f06f85e504b3', theme: 'premium', kicker: 'MARITIME, REFINED', headline: <>Every detail.<br/><em>In safe hands.</em></>, intro: 'Quietly capable, carefully connected. We coordinate the essentials behind a smooth and considered port call.', cta: 'Discover our approach', index: '03' },
}
const photos = (id: string, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`

function Presentation() {
  return <main className="presentation">
    <nav className="presentation-nav">
      <a className="brand-lockup" href="#top">
        <span className="brand-mark"><Anchor size={18}/></span>
        <span>FIELDNOTES <small>STUDIO / CONCEPTS</small></span>
      </a>
      <span className="nav-note">INDEPENDENT DESIGN PROPOSALS <span>·</span> 2026</span>
    </nav>
    <section className="presentation-hero" id="top">
      <div className="pres-copy">
        <p className="eyebrow">
          <span className="eyebrow-line"/> A DIGITAL IDENTITY EXPLORATION
        </p>
        <h1>MARITIME<br/><i>WEBSITE</i><br/>DESIGN PRESENTATION</h1>
        <p className="pres-intro">Three distinct directions for a maritime agency with a world of possibility ahead.</p>
        <a href="#concepts" className="round-link">EXPLORE CONCEPTS <ArrowDown size={15}/></a>
      </div>
      <div className="pres-image">
        <img src={photos('photo-1500375592092-40eb2168fd21', 1300)} 
          alt="Sunlit ocean waves at the open sea"/>
        <div className="image-caption"><span>FIELD STUDY / 01</span>
          <span>OPEN WATER, OPEN POSSIBILITIES</span>
        </div><div className="pres-index">01 — 03
      </div>
      </div>
    </section>
    <section className="concept-list" id="concepts">
      <div className="section-heading">
        <span>THREE DIRECTIONS</span>
          <p>Each concept brings its own perspective on what a modern maritime partner can be.</p>
      </div>
      {(Object.keys(concepts) as Concept[]).map((key, i) => { const c = concepts[key]; 
        return <a className={`concept-row ${c.theme}`} href={`/concept-${key}`} 
        key={key}><div className="row-index">0{i + 1}</div>
        <div className="row-photo">
          <img src={photos(c.image, 600)} alt=""/>
          <span>VIEW CONCEPT <ArrowUpRight size={14}/></span>
        </div>
        <div className="row-text">
          <span className="row-label">CONCEPT / 0{i + 1}</span>
          <h2>{c.title}</h2><p>{c.subtitle}</p>
        </div><ArrowRight className="row-arrow" size={22}/></a> })}
    </section>
      <footer className="presentation-footer">
        <a className="brand-lockup" href="#top">
          <span className="brand-mark"><Anchor size={16}/></span>
          <span>FIELDNOTES <small>STUDIO / CONCEPTS</small></span>
        </a><span>CONCEPT PRESENTATION · FOR DISCUSSION</span>
        <span>© 2025</span>
      </footer>
  </main>
}

function ContactForm() {
  const [sent, setSent] = useState(false)
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); if (e.currentTarget.reportValidity()) setSent(true) }
  return <form className="contact-form" onSubmit={submit}><p className="form-note">DEMONSTRATION FORM · NO ENQUIRY WILL BE SENT</p><label>Your name<input name="name" required placeholder="Name"/></label><label>Email address<input type="email" name="email" required placeholder="you@company.com"/></label><label>How can we help?<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Ship agency</option><option>Port call coordination</option><option>Marine logistics</option><option>Other / to be confirmed</option></select></label><button className="button button-primary" type="submit">{sent ? <>Message noted <Check size={16}/></> : <>Send an enquiry <ArrowRight size={16}/></>}</button>{sent && <p className="success-message" role="status">Thank you. This prototype has recorded your demonstration submission.</p>}</form>
}

function ConceptSite({ id }: { id: Concept }) {
  const c = concepts[id], [menu, setMenu] = useState(false), [service, setService] = useState<number | null>(null)
  const services = ['Ship agency services', 'Port call coordination', 'Vessel husbandry', 'Marine logistics']
  const icons = [<Ship/>, <Anchor/>, <Compass/>, <Container/>]
  return <main className={`site ${c.theme}`}>
    <header className="site-header">
      <a href="/" className="site-logo">
        <span className="logo-icon"><Anchor size={18}/></span>
        <span>CROSSOVER.<small>MARITIME AGENCY</small></span>
      </a>
      <button className="mobile-toggle" 
        aria-label={menu ? 'Close menu' : 'Open menu'} 
        onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}
      </button>
      <nav className={menu ? 'site-nav open' : 
        'site-nav'}>{[['About','about'],['Services','services'],
        ['Operations','operations'],['Contact','contact']].map(([label, href]) => 
        <a key={href} href={`#${href}`} onClick={() => setMenu(false)}>{label}</a>
        )}
        <a className="nav-cta" href="#contact">Start a conversation <ArrowUpRight size={14}/></a>
      </nav>
    </header>
    <section className="site-hero" 
        style={{backgroundImage:`linear-gradient
        (90deg, rgba(4,20,37,.78), rgba(4,20,37,.2)), 
        url(${photos(c.image)})`}}>
      <div className="hero-content">
        <p className="eyebrow">
          <span className="eyebrow-line"/>{c.kicker}
        </p>
        <h1>{c.headline}</h1>
        <p className="hero-intro">{c.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#services">{c.cta}<ArrowRight size={16}/></a>
          <a className="text-link" href="#about">Get to know us <ArrowDown size={15}/></a>
        </div>
      </div>
      <div className="hero-bottom">
        <span>PORT AGENCY · MARINE LOGISTICS · VESSEL SUPPORT</span>
        <span>SCROLL TO EXPLORE <ArrowDown size={13}/></span>
      </div>
        <span className="hero-index">0{c.index} <i>/ 03</i></span>
    </section>
    <section className="intro-section" id="about">
      <div className="section-kicker">
        <span>01</span>
        <span>ABOUT CROSSOVER MARITIME.</span>
      </div>
      <div className="intro-main"><h2>Good things happen<br/>when <em>everything connects.</em></h2>
        <div className="intro-body">
          <p>We are a maritime agency concept built around a simple idea: 
            every successful port call depends on people who care about the details.
          </p>
          <p>Our team coordinates the moving parts with a steady hand and a clear 
            line of communication—from pre-arrival planning through to departure.
          </p>
          <a className="under-link" href="#operations">Our approach <ArrowRight size={15}/></a>
        </div>
      </div>
      <div className="value-strip">
        <div><ShieldCheck/><b>Safety, always</b>
        <span>Thoughtful preparation at every stage.</span>
      </div>
      <div><Waves/><b>Reliable by nature</b>
        <span>Clear updates and dependable follow-through.</span>
      </div>
      <div><Globe2/><b>Connected locally</b>
        <span>On-the-ground coordination, port by port.</span>
      </div></div>
    </section>
    <section className="services-section" id="services">
      <div className="section-kicker">
        <span>02</span>
        <span>WHAT WE CAN DO</span>
      </div>
    <div className="services-head">
      <h2>Practical support.<br/><em>Precisely delivered.</em></h2>
      <p>Illustrative service areas for this concept. 
        Final scope to be confirmed with the client.</p>
    </div>
    <div className="service-grid">
      {services.map((name, i) => <button key={name} 
        className={`service-card ${service === i ? 'selected' : ''}`} 
        onClick={() => setService(service === i ? null : i)} 
        aria-expanded={service === i}>
          <span className="service-icon">{icons[i]}</span>
          <span className="service-no">0{i + 1}</span>
          <h3>{name}</h3>
          <p>{service === i ? 'Scope to be confirmed with the client. Support may include planning, local coordination and clear progress updates.' : ['Coordinating port formalities and local support for vessel calls.','Keeping port call requirements, people and timelines in sync.','Supporting crew, stores and vessel requirements alongside.','Connecting port-side needs with the right transport and supply.'][i]}</p>
          <span className="card-more">{service === i ? 'CLOSE DETAIL' : 'EXPLORE SERVICE'} <ArrowUpRight size={14}/></span></button>)}</div></section>
    <section className="operations-section" id="operations">
      <div className="operations-photo"><img src={photos('photo-1498623116890-37e912163d5d', 1100)} alt="Cargo ship moving through a working harbour"/><span className="photo-caption">A WORLD OF CONNECTIONS / COVERAGE TO BE CONFIRMED</span></div><div className="operations-copy"><div className="section-kicker"><span>03</span><span>OUR OPERATIONS</span></div><h2>Local knowledge.<br/><em>Wider horizons.</em></h2><p>From a single port call to a network of maritime logistics, we help bring the right people and information together where it matters.</p><div className="coverage-box"><span className="coverage-icon"><Globe2/></span><div><b>Ports &amp; locations served</b><p>Coverage details to be confirmed with the client.</p></div><ChevronDown size={17}/></div><div className="coverage-tags"><span>PORT AGENCY</span><span>VESSEL SUPPORT</span><span>MARINE LOGISTICS</span></div></div></section>
    <section className="quote-section"><span className="quote-mark">“</span><blockquote>“A responsive, professional team that makes every port call feel considered.”</blockquote><p>ILLUSTRATIVE TESTIMONIAL · PLACEHOLDER FOR CLIENT APPROVAL</p><div className="quote-lines"><i/><i/><i/></div></section>
    <section className="contact-section" id="contact"><div className="contact-copy"><div className="section-kicker"><span>04</span><span>GET IN TOUCH</span></div><h2>Let’s make your<br/><em>next call count.</em></h2><p>Tell us what you need. We’ll be glad to talk through the possibilities.</p><div className="contact-detail"><span>EMAIL</span><b>hello@agency.example</b><span>TELEPHONE</span><b>+00 (0) 000 000 0000</b><span>OFFICE</span><b>Office address to be confirmed</b></div><div className="map-placeholder"><Globe2/><span>MAP INTEGRATION PLACEHOLDER</span></div></div><ContactForm/></section>
    <footer className="site-footer"><a href="/" className="site-logo"><span className="logo-icon"><Anchor size={17}/></span><span>CROSSOVER.<small>MARITIME AGENCY</small></span></a><p>Carefully connected. Ready for the next call.</p><div className="footer-meta"><span>SAMPLE CONTENT · ALL DETAILS SUBJECT TO CLIENT CONFIRMATION</span><a href="#top">BACK TO TOP ↑</a></div></footer>
  </main>
}

export default function App() {
  const match = window.location.pathname.match(/concept-([abc])/i)
  return match ? <><a className="back-presentation" href="/"><ArrowLeft size={15}/> ALL CONCEPTS</a><ConceptSite id={match[1].toLowerCase() as Concept}/></> : <Presentation/>
}
