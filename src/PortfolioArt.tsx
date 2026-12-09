import { ArrowIcon } from './ArrowIcon'
import { Link } from 'react-router'

import { ArchiveImage } from './ArchiveImage'
import type { Project } from './archiveData'

export function ProjectArtwork({ project }: { project: Project }) {
  const phone = <div className="concept-phone" aria-hidden="true">
    <span>{project.name}</span>
    <svg viewBox="0 0 180 160"><path d="M0 27C82-12 154-10 179 69C136 151 67 161 0 124Z" /></svg>
    <i /><i />
  </div>

  return (
    <div className="folder-art">
      {project.thumbnail
        ? <ArchiveImage key={project.thumbnail.path} className="project-screenshot" asset={project.thumbnail} fallback={phone} />
        : phone}
      {project.artifact && <ArchiveImage key={project.artifact.path} className="folder-artifact" asset={project.artifact} />}
    </div>
  )
}

export function ConceptFolder({ project }: { project: Project }) {
  return (
    <article className={`folder folder--${project.theme}`}>
      <p className="folder-tab">{project.id} / {project.name}</p>
      <div className="folder-body">
        <ProjectArtwork project={project} />
        <h3>{project.title}</h3>
        <p className="folder-status">{project.status}</p>
        <Link className="concept-link" to={`/projects/${project.slug}`} aria-label={`View concept: ${project.name}, ${project.title}`}>
          View concept <ArrowIcon />
        </Link>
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
