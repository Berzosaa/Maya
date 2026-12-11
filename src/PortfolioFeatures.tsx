import { useId, useState } from 'react'
import { Link } from 'react-router'
import { ArchiveImage } from './ArchiveImage'
import { ArrowIcon } from './ArrowIcon'
import { assetUrl, profile, projects, type Comparison, type Project, type Prototype } from './archiveData'

export function BeforeAfter({ comparison }: { comparison?: Comparison }) {
  const id = useId()
  const [value, setValue] = useState(50)
  if (!comparison) return <p className="archive-empty">A before-and-after pair will appear here when both versions are ready.</p>
  return <div className="feature-comparison">
    <div className="comparison-images">
      <ArchiveImage asset={comparison.before} />
      <div className="comparison-after" style={{ clipPath: 'inset(0 ' + (100 - value) + '% 0 0)' }}>
        <ArchiveImage asset={comparison.after} />
      </div>
      <span className="comparison-divider" style={{ left: value + '%' }} aria-hidden="true" />
    </div>
    <label htmlFor={id}>Show the after version ({value}%)</label>
    <input type="range" id={id} min="0" max="100" value={value} onChange={event => setValue(event.target.valueAsNumber)} />
    <p>Before: {comparison.before.alt} <br />After: {comparison.after.alt}</p>
  </div>
}

function PrototypePreview({ prototype }: { prototype: Prototype }) {
  const [show, setShow] = useState(false)
  const embed = prototype.embedUrl?.startsWith('https://') ? prototype.embedUrl : undefined
  return <>
    {prototype.preview && <ArchiveImage asset={prototype.preview} />}
    <a href={prototype.url} target="_blank" rel="noopener noreferrer">{prototype.label} (opens in a new tab) <ArrowIcon /></a>
    {embed && <details onToggle={event => setShow(event.currentTarget.open)}>
      <summary>Preview {prototype.label}</summary>
      {show && <iframe className="prototype-embed" src={embed} title={prototype.label} sandbox="allow-scripts allow-forms" referrerPolicy="no-referrer" loading="lazy" />}
    </details>}
  </>
}

export function ProjectFeatures({ project }: { project: Project }) {
  return <section className="archive-entry feature-notes">
    <h2>Project notebook</h2>
    <details><summary>Before and after</summary><BeforeAfter comparison={project.comparison} /></details>
    <details><summary>Prototype previews</summary>
      {project.prototypes?.length ? <ul>{project.prototypes.map(prototype =>
        <li key={prototype.url}><PrototypePreview prototype={prototype} /></li>
      )}</ul> : <p className="archive-empty">There’s no prototype to preview yet.</p>}
    </details>
    <details><summary>Design annotations</summary>
      {project.annotations?.length ? project.annotations.map(note => <details key={note.title}><summary>{note.title}</summary><p>{note.text}</p></details>)
        : <p className="archive-empty">Annotations will be added alongside the designs they refer to.</p>}
    </details>
    <details><summary>Development timeline</summary>
      {project.milestones?.length ? <ol>{project.milestones.map(item => <li key={item.title}>{item.date && <span>{item.date} · </span>}<strong>{item.title}</strong><p>{item.text}</p></li>)}</ol>
        : <p className="archive-empty">I haven’t added dated milestones yet.</p>}
    </details>
    <details><summary>Design decision journal</summary>
      {project.journal?.length ? project.journal.map(note => <article key={note.title}><h3>{note.title}</h3><p>{note.text}</p></article>)
        : <p className="archive-empty">I’ll use this space to record decisions as they happen.</p>}
    </details>
  </section>
}

export function QuickSummary({ project }: { project: Project }) {
  return <details className="feature-notes quick-summary">
    <summary>Case study summary</summary>
    <p>{project.summary ?? 'This project is still taking shape. I haven’t added a case study summary yet.'}</p>
    <dl className="archive-details">
      <div><dt>Status</dt><dd>{project.status}</dd></div>
      <div><dt>Skills</dt><dd>{project.skills?.join(', ') || 'I haven’t listed the skills for this project yet.'}</dd></div>
      <div><dt>Research methods</dt><dd>{project.methods?.join(', ') || 'I haven’t documented any methods yet.'}</dd></div>
    </dl>
  </details>
}

export function PortfolioOverview() {
  return <>
    <header className="archive-page-heading"><p className="eyebrow">Portfolio overview</p><h1>Maya Berzosa</h1><p>UX Design Student · Chicago, IL</p></header>
    <section className="archive-entry">
      <h2>Selected projects</h2>
      <ul>{projects.map(project => <li key={project.id}><Link to={'/projects/' + project.slug}>{project.name} · {project.title}</Link> <small>({project.status})</small></li>)}</ul>
    </section>
    <section className="archive-entry">
      <h2>Education and skills</h2>
      <p>Studying User Experience Design at DePaul University. Expected graduation in 2028.</p>
      <p>Areas I’m developing include wireframing, prototyping, responsive web design and accessibility. This portfolio is built with React, TypeScript and CSS.</p>
    </section>
    <section className="archive-entry">
      <h2>Internship availability</h2>
      <p>I'm currently looking for an internship where I can apply what I've been learning at DePaul to design problems outside the classroom.</p>
      <ul>
        <li>{profile.resume ? <a href={assetUrl(profile.resume)} download>Download résumé (PDF)</a> : <Link to="/resume">Résumé and education</Link>}</li>
        {profile.linkedin && <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn (opens in a new tab) <ArrowIcon /></a></li>}
        <li>{profile.email ? <a href={'mailto:' + profile.email}>Email Maya</a> : <Link to="/contact">Contact</Link>}</li>
      </ul>
    </section>
  </>
}
