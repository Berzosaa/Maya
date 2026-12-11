import { ArrowIcon } from './ArrowIcon'
import { Link } from 'react-router'

import { ArchiveImage } from './ArchiveImage'
import type { Project } from './archiveData'

function ProjectPlate({ theme }: Pick<Project, 'theme'>) {
  if (theme === 'venus') return (
    <svg className="project-plate plate-venus" viewBox="0 0 280 280" fill="none" aria-hidden="true">
      <g stroke="currentColor">
        <circle cx="140" cy="140" r="117" strokeOpacity=".32" />
        <circle cx="140" cy="140" r="101" strokeDasharray="1 6" strokeOpacity=".6" />
        <path d="M140 230C49 210 52 90 140 49c88 41 91 161 0 181ZM140 218C67 195 76 109 140 60c64 49 73 135 0 158ZM140 206c-45-24-42-76 0-134 42 58 45 110 0 134Z" />
        <path d="M140 232C91 191 69 185 45 166c-21-17-22-41-17-66 14 24 30 25 61 31M140 232c49-41 71-47 95-66 21-17 22-41 17-66-14 24-30 25-61 31M140 170V42" strokeOpacity=".8" />
        <path d="M127 243h26m-13-5v11M41 77h14m-7-7v14m177-7h14m-7-7v14" strokeOpacity=".7" />
      </g>
    </svg>
  )

  if (theme === 'care') return (
    <svg className="project-plate plate-care" viewBox="0 0 280 205" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M16 19h248v166H16zM23 26h234v152H23zM28 41h224m-224 116h224" opacity=".56" />
        <path d="M42 52h46m-46 6h28m128 110h38" opacity=".72" />
        <g fill="var(--ivory)" fillOpacity=".58">
          <rect x="47" y="76" width="74" height="30" rx="15" />
          <rect x="154" y="76" width="74" height="30" rx="15" />
          <rect x="47" y="116" width="74" height="30" rx="15" />
          <rect x="154" y="116" width="74" height="30" rx="15" />
        </g>
        <path d="M84 76v30m107-30v30M84 116v30m107-30v30" />
        <path d="M134 81h6m-3-3v6m-3 42h6m-3-3v6" opacity=".7" />
      </g>
    </svg>
  )

  return (
    <svg className="project-plate plate-orbit" viewBox="0 0 300 250" fill="none" aria-hidden="true">
      <g stroke="currentColor">
        <circle cx="149" cy="126" r="102" strokeOpacity=".35" />
        <circle cx="149" cy="126" r="86" strokeDasharray="1 7" strokeOpacity=".7" />
        <ellipse cx="149" cy="126" rx="118" ry="50" transform="rotate(-29 149 126)" />
        <ellipse className="orbit-track" stroke="currentColor" cx="149" cy="126" rx="111" ry="51" transform="rotate(38 149 126)" strokeOpacity=".75" />
        <circle cx="149" cy="126" r="25" strokeOpacity=".62" />
        <circle className="orbit-center" cx="149" cy="126" r="14" stroke="currentColor" fill="currentColor" fillOpacity=".39" />
        <path className="orbit-star" stroke="currentColor" d="M44 51h20m-10-10v20m202 121h18m-9-9v18M227 39h13m-6.5-6.5v13m-78 178h16m-8-8v16M70 188h14m-7-7v14" />
        <circle className="orbit-star" cx="233" cy="62" r="4" fill="currentColor" stroke="currentColor" /><circle cx="96" cy="188" r="3" fill="currentColor" />
      </g>
    </svg>
  )
}

export function ProjectArtwork({ project }: { project: Project }) {
  const phone = <div className="concept-phone" aria-hidden="true">
    <span>{project.name}</span>
    <svg viewBox="0 0 180 160"><path d="M0 27C82-12 154-10 179 69C136 151 67 161 0 124Z" /></svg>
    <i /><i />
  </div>

  const concept = <div className="concept-still-life">
    <ProjectPlate theme={project.theme} />
    {phone}
  </div>

  return (
    <div className="folder-art">
      {project.thumbnail
        ? <ArchiveImage key={project.thumbnail.path} className="project-screenshot" asset={project.thumbnail} fallback={concept} />
        : concept}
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
  return <div className={`swatches${paper ? ' swatches--ivory' : ''}`}><i /><i /><i /><i /></div>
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
