import { useEffect, useState } from 'react'
import { BotanicalPhoto, Reveal } from './PortfolioMotion'
import { Link } from 'react-router'
import { PortfolioRoutes } from './PortfolioRoutes'
import { ArchiveImage } from './ArchiveImage'
import { assetUrl, profile, projects } from './archiveData'
import { ConceptFolder, ProcessArt, ContactArt } from './PortfolioArt'

const phases = [
  { title: 'Understand.', description: 'Research, empathy and discovering what people actually need.', art: 'understand' },
  { title: 'Experiment.', description: 'Exploring possibilities through wireframes, visual systems and prototypes.', art: 'experiment' },
  { title: 'Refine.', description: 'Turning creative ideas into intentional, usable digital experiences.', art: 'refine' },
] as const

export default function App() {
  const [manualReduction, setManualReduction] = useState(() => localStorage.getItem('maya-reduce-motion') === 'true')
  const [systemReduction, setSystemReduction] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [finePointer, setFinePointer] = useState(() => matchMedia('(hover: hover) and (pointer: fine)').matches)
  const [activeSection, setActiveSection] = useState(() => window.location.hash.replace(/^#\/?/, ''))

  useEffect(() => {
    const reduction = matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = matchMedia('(hover: hover) and (pointer: fine)')
    const updateReduction = () => setSystemReduction(reduction.matches)
    const updatePointer = () => setFinePointer(pointer.matches)
    const updateSection = () => setActiveSection(window.location.hash.replace(/^#\/?/, ''))
    reduction.addEventListener('change', updateReduction)
    pointer.addEventListener('change', updatePointer)
    window.addEventListener('hashchange', updateSection)
    return () => {
      reduction.removeEventListener('change', updateReduction)
      pointer.removeEventListener('change', updatePointer)
      window.removeEventListener('hashchange', updateSection)
    }
  }, [])

  const reduceMotion = systemReduction || manualReduction
  const changeMotion = (reduce: boolean) => {
    setManualReduction(reduce)
    localStorage.setItem('maya-reduce-motion', String(reduce))
  }
  const current = (section: string) => activeSection === section ? 'location' as const : undefined


  const footer = (
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <a className="footer-name" href="#/">Maya <em>Berzosa.</em></a>
            <p>UX designer &amp; creative thinker.</p>
          </div>
          <nav aria-label="Explore">
            <h2>Explore</h2>
            <Link to="/work">Work</Link>
            <Link to="/about">About</Link>
            <Link to="/resume">Résumé</Link>
            <Link to="/playground">Playground</Link>
            <Link to="/studio-notes">Studio Notes</Link>
          </nav>
          <nav aria-label="Connect">
            <h2>Connect</h2>
            {profile.linkedin && <a href={profile.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>}
            <Link to="/contact">Contact <span aria-hidden="true">↗</span></Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <small>© 2026 Maya Berzosa</small>
          <label className="motion-toggle">
            <input type="checkbox" checked={reduceMotion} disabled={systemReduction} title={systemReduction ? 'Reduced motion is enabled in your system settings' : undefined} onChange={event => changeMotion(event.target.checked)} />
            <span className="toggle-track" aria-hidden="true" />
            Reduce motion
          </label>
        </div>
      </footer>
  )

  return (
    <div className="portfolio" data-reduce-motion={reduceMotion}>
      <PortfolioRoutes enabled={!reduceMotion} footer={footer}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="hero" id="top">
        <BotanicalPhoto parallax={!reduceMotion && finePointer} src={assetUrl('images/hero/beautiful-flowers-seen-humidity-glass.jpg')} />
        <div className="hero-nav">
          <a className="monogram" href="#top" aria-label="Maya Berzosa, home">MB.</a>
          <nav aria-label="Main navigation">
            <a href="#work" aria-current={current('work')}>Work</a>
            <a href="#about" aria-current={current('about')}>About</a>
            <Link to="/resume">Resume</Link>
            <a href="#contact" aria-current={current('contact')}>Contact</a>
          </nav>
        </div>
        <p className="hero-discipline">Design &amp; Creative Technology</p>
        <h1><em>Maya</em><span>Berzosa</span></h1>
        <p className="hero-purpose">Grounded in purpose<br />Guided by imagination</p>
        <a className="hero-explore" href="#work">Explore <span aria-hidden="true">↓</span></a>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="archive" id="work" aria-labelledby="archive-heading">
          <Reveal><h2 id="archive-heading" tabIndex={-1}>The creative archive.</h2></Reveal>
          <p className="archive-subtitle">Explorations in Design &amp; Technology</p>
          <div className="archive-grid">
            <div className="archive-lead">
              <p className="archive-intro">A collection of ideas exploring the intersection of human experience, creativity and technology.</p>
              <Link className="archive-directory" to="/work">Browse the archive <span aria-hidden="true">↗</span></Link>
            </div>
            {projects.map(project => <Reveal key={project.id}><ConceptFolder project={project} /></Reveal>)}
          </div>

        </section>

        <section className="approach" id="approach" aria-labelledby="approach-heading">
          <p className="eyebrow">My approach</p>
          <Reveal><h2 id="approach-heading">From curiosity <em>to creation.</em></h2></Reveal>
          <ol className="phases">
            {phases.map((phase, index) => (
              <li className="phase" key={phase.art}>
                <div>
                  <p className="eyebrow" aria-hidden="true">0{index + 1}</p>
                  <h3>{phase.title}</h3>
                  <p className="phase-description">{phase.description}</p>
                </div>
                <Reveal><ProcessArt phase={phase.art} /></Reveal>
              </li>
            ))}
          </ol>
        </section>

        <section className="about" id="about" aria-labelledby="about-heading">
          <div className="portraits">
            <div className="polaroid portrait">{profile.portrait ? <ArchiveImage asset={profile.portrait} fallback={<span>Portrait forthcoming</span>} /> : <span>Portrait forthcoming</span>}</div>
            <div className="polaroid lifestyle">{profile.lifestyle ? <ArchiveImage asset={profile.lifestyle} fallback={<span>Lifestyle photo forthcoming</span>} /> : <span>Lifestyle photo forthcoming</span>}</div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">Behind the design</p>
            <h2 id="about-heading">Grounded in curiosity. <em>Guided by imagination.</em></h2>
            <p className="body-copy">I'm Maya, a Chicago-based UX design student exploring the intersection of creativity, technology and human experience.</p>
            <dl>
              <div><dt>Studying</dt><dd>UX Design, DePaul University</dd></div>
              <div><dt>Based in</dt><dd>Chicago, Illinois</dd></div>
            </dl>
            <Link className="about-more" to="/about">More about me <span aria-hidden="true">↗</span></Link>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-heading">
          <div>
            <p className="eyebrow">Let's connect</p>
            <h2 id="contact-heading">Something in mind? <em>Let's imagine what's possible.</em></h2>
            <p className="body-copy">Open to UX design internships, creative collaborations and meaningful conversations.</p>
            <Link to="/contact" className="contact-button">Get in touch <span aria-hidden="true">↗</span></Link>
          </div>
          <Reveal><ContactArt /></Reveal>
        </section>
      </main>

      </PortfolioRoutes>
    </div>
  )
}
