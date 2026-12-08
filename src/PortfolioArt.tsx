import { Link } from 'react-router'

export type Concept = {
  label: string
  name: string
  title: string
  theme: 'venus' | 'care' | 'orbit'
  screenshot?: { path: string; alt: string }
}

export function ConceptFolder({ concept, projectAvailable }: { concept: Concept; projectAvailable: boolean }) {
  return (
    <article className={`folder folder--${concept.theme}`}>
      <p className="folder-tab">{concept.label}</p>
      <div className="folder-body">
        <div className="folder-art">
          {concept.screenshot
            ? <img className="project-screenshot" src={import.meta.env.BASE_URL + concept.screenshot.path} alt={concept.screenshot.alt} loading="lazy" />
            : <div className="concept-phone" aria-hidden="true">
                <span>{concept.name}</span>
                <svg viewBox="0 0 180 160"><path d="M0 27C82-12 154-10 179 69C136 151 67 161 0 124Z" /></svg>
                <i /><i />
              </div>}
        </div>
        <h3>{concept.title}</h3>
        {projectAvailable
          ? <Link className="concept-link" to={`/projects/${concept.theme}`}>View concept <span aria-hidden="true">↗</span></Link>
          : <span className="concept-link" aria-disabled="true">View concept <span aria-hidden="true">↗</span></span>}
      </div>
    </article>
  )
}

function Swatches({ paper = false }: { paper?: boolean }) {
  return <div className={`swatches${paper ? ' swatches--paper' : ''}`}><i /><i /><i /><i /></div>
}

export function ProcessArt({ phase }: { phase: 'understand' | 'experiment' | 'refine' }) {
  return (
    <div className={`process-art process-art--${phase}`} aria-hidden="true">
      {phase === 'understand' && ['Observe', 'Ask', 'Synthesize'].map(label => (
        <div className="notebook" key={label}>
          <span>{label}</span><i /><i /><i /><i /><i />
        </div>
      ))}
      {phase === 'experiment' && <>
        <div className="wireframe"><span>Wireframe</span><i /><i /><i /><i /><i /></div>
        <div className="palette"><span>Visual system</span><Swatches /></div>
      </>}
      {phase === 'refine' && [1, 2, 3].map(screen => (
        <div className="process-phone" key={screen}><i /><i /><i /><i /></div>
      ))}
    </div>
  )
}

export function ContactArt() {
  return (
    <div className="contact-art" aria-hidden="true">
      <div className="contact-board"><i /><i /><i /></div>
      <div className="type-card">Aa</div>
      <Swatches paper />
    </div>
  )
}
