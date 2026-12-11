import { ArrowIcon } from './ArrowIcon'
import { useState } from 'react'
import { Link } from 'react-router'
import { assetUrl, experiments, profile, projects, studioNotes, studySections, portfolioStudy, type Asset, type Entry, type Project, type StudioEntry } from './archiveData'
import { ConceptFolder, ProjectArtwork } from './PortfolioArt'
import { ArchiveImage } from './ArchiveImage'
import { DesignLab } from './DesignLab'
import { BeforeAfter, ProjectFeatures, QuickSummary } from './PortfolioFeatures'

function Gallery({ assets }: { assets: Asset[] }) {
  return <div className="archive-gallery">{assets.map(asset => (
    <figure key={asset.path}>
      <ArchiveImage asset={asset} />
      {asset.caption && <figcaption>{asset.caption}</figcaption>}
    </figure>
  ))}</div>
}

function EntryBody({ entry }: { entry: Entry }) {
  return <>
    {entry.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    {!!entry.images?.length && <Gallery assets={entry.images} />}
    {!!entry.links?.length && <ul>{entry.links.map(link => <li key={link.url}><a href={link.url}>{link.label}</a></li>)}</ul>}
  </>
}

function hasContent(entry?: Entry) {
  return Boolean(entry?.paragraphs?.length || entry?.images?.length || entry?.links?.length)
}

function Details({ fields, preview = false }: { fields: [string, string | undefined][]; preview?: boolean }) {
  const visible = fields.filter(([, value]) => value || preview)
  if (!visible.length) return null
  return <dl className="archive-details">{visible.map(([label, value]) => (
    <div key={label}><dt>{label}</dt><dd>{value || 'Content slot'}</dd></div>
  ))}</dl>
}

function PageHeading({ title, kicker, description }: { title: string; kicker?: string; description?: string }) {
  return <header className="archive-page-heading">
    {kicker && <p className="eyebrow">{kicker}</p>}
    <h1>{title}</h1>
    {description && <p>{description}</p>}
  </header>
}

export function WorkPage() {
  return <>
    <PageHeading title="The creative archive." kicker="Projects, 2026–present" />
    <div className="archive-grid">
      <p className="archive-intro">This archive documents my development as a designer through the projects I've taken on during my time at DePaul. Each project reflects my understanding of design at a different point in my education.</p>
      {projects.map(project => <ConceptFolder key={project.id} project={project} />)}
    </div>
  </>
}

export function ProjectView({ project, full }: { project: Project; full: boolean }) {
  const [showSlots, setShowSlots] = useState(false)
  const preview = import.meta.env.DEV && showSlots
  const studyPath = `/projects/${project.slug}/case-study`
  const fields: [string, string | undefined][] = [
    ['Purpose', project.purpose], ['Role', project.role], ['Contribution', project.contribution], ['Available outcome', project.outcome],
  ]
  const completeSections = studySections.filter(([key]) => hasContent(project.study?.[key]))
  const hasStudy = completeSections.length > 0 || !!project.gallery?.length || !!project.prototypes?.length
  return <>
    <Link className="archive-back" to={full ? `/projects/${project.slug}` : '/work'}><ArrowIcon direction="left" /> {full ? 'Project quick view' : 'The creative archive'}</Link>
    <div className="project-intro">
      <div className="project-intro-copy">
        <PageHeading title={project.title} kicker={`${project.name} · ${project.status}`} description={project.description} />
        <Details preview={preview} fields={full ? [...fields, ['Category', project.category], ['Team', project.team], ['Timeline', project.timeline], ['Tools', project.tools?.join(', ')]] : fields} />
        {project.status !== 'Case study ready' && !full && <p className="project-note">This project is currently in development. I'll be documenting my process here as the project progresses.</p>}
        <QuickSummary project={project} />
        {!full && <Link className="archive-action" to={studyPath}>View case study <ArrowIcon /></Link>}
      </div>
      <figure className={`project-visual folder--${project.theme}`}>
        <ProjectArtwork project={project} />
        {!project.thumbnail && <figcaption>Concept illustration</figcaption>}
      </figure>
    </div>
    {import.meta.env.DEV && <label className="archive-preview"><input type="checkbox" checked={showSlots} onChange={event => setShowSlots(event.target.checked)} /> Show empty content slots</label>}
    {full && <>
      {!hasStudy && !preview && <p className="archive-empty">This project is currently in development. I'll be documenting my process here as the project progresses.</p>}
      {(preview || completeSections.length > 0) && <nav aria-label="Case study contents" className="archive-index">
        {(preview ? studySections : completeSections).map(([key, label]) => <a key={key} href={`#${studyPath}?section=${key}`}>{label}</a>)}
      </nav>}
      {studySections.map(([key, label]) => {
        const entry = project.study?.[key]
        return (hasContent(entry) || preview) && <section className="archive-entry" id={key} key={key}>
          <h2>{label}</h2>
          {entry && hasContent(entry) ? <EntryBody entry={entry} /> : <p className="archive-empty">Content slot</p>}
        </section>
      })}
      {(preview || !!project.gallery?.length) && <section className="archive-entry"><h2>Gallery</h2>{project.gallery?.length ? <Gallery assets={project.gallery} /> : <p className="archive-empty">Image slots</p>}</section>}
      {(preview || !!project.colors?.length) && <section className="archive-entry"><h2>Project colors</h2>{project.colors?.length ? <ul className="archive-colors">{project.colors.map(color => <li key={color}><span style={{ backgroundColor: color }} />{color}</li>)}</ul> : <p className="archive-empty">Palette slot</p>}</section>}
      <ProjectFeatures project={project} />
    </>}
    {preview && <section className="archive-entry"><h2>Project thumbnail</h2>{project.thumbnail ? <ArchiveImage asset={project.thumbnail} /> : <p className="archive-empty">Thumbnail slot</p>}<h2>Folder artifact</h2>{project.artifact ? <ArchiveImage asset={project.artifact} /> : <p className="archive-empty">Artifact image slot</p>}</section>}
  </>
}

export function StudioPage({ notes, entry }: { notes: boolean; entry?: StudioEntry }) {
  const path = notes ? '/studio-notes' : '/playground'
  const name = notes ? 'Studio Notes' : 'Playground'
  const entries = notes ? studioNotes : experiments
  if (entry) return <>
    <Link className="archive-back" to={path}><ArrowIcon direction="left" /> {name}</Link>
    <PageHeading title={entry.title} kicker={name} description={entry.summary} />
    <section className="archive-entry">{entry.content && hasContent(entry.content) ? <EntryBody entry={entry.content} /> : <p className="archive-empty">This entry is in development.</p>}</section>
  </>
  return <>
    <PageHeading title={name} />
    <Link className="archive-back" to={notes ? '/playground' : '/studio-notes'}>{notes ? 'Explore the Playground' : 'Read Studio Notes'} <ArrowIcon direction="right" /></Link>
    {notes ? <p className="feature-link"><Link className="archive-action" to="/studio-notes/portfolio">How I built this portfolio <ArrowIcon /></Link></p> : <DesignLab />}
    {entries.length ? <ul className="archive-list">{entries.map(item => <li key={item.slug}><Link to={`${path}/${item.slug}`}>{item.title}</Link>{item.summary && <p>{item.summary}</p>}</li>)}</ul>
      : <p className="archive-empty">{notes ? 'A lot of my inspiration comes from things that weren\'t necessarily created with digital design in mind. This is where I document those observations and explore how they might influence my own work.' : 'Sometimes an idea is interesting enough to explore without knowing what it will eventually become. The playground gives me somewhere to work through those ideas without the expectations of a finished project.'}</p>}
  </>
}

export function PortfolioStudyPage() {
  const sections: { title: string; prompt: string; entry?: Entry; comparison?: import('./archiveData').Comparison }[] = portfolioStudy
  return <>
    <Link className="archive-back" to="/studio-notes"><ArrowIcon direction="left" /> Studio Notes</Link>
    <PageHeading title="How I built this portfolio" description="I’m keeping a record of how this site changes as I learn. These are the parts of the process I want to come back to." />
    <section className="archive-entry feature-notes" aria-label="Portfolio case study sections">
      {sections.map(section => <details key={section.title}><summary>{section.title}</summary>
        <p>{section.prompt}</p>
        {section.entry ? <EntryBody entry={section.entry} /> : <p className="archive-empty">I haven’t added material to this section yet.</p>}
        {section.comparison && <BeforeAfter comparison={section.comparison} />}
      </details>)}
    </section>
  </>
}

export function ProfilePage({ page }: { page: 'about' | 'resume' | 'contact' }) {
  if (page === 'about') return <>
    <PageHeading title="Behind the design" kicker="About Maya" description="I'm currently studying User Experience Design at DePaul University in Chicago. What drew me to UX was the realization that design has a much larger influence on our everyday experiences than we tend to notice." />
    <Details fields={[[ 'Studying', 'UX Design, DePaul University'], ['Graduating', '2028'], ['Based in', 'Chicago, Illinois']]} />
    <Link className="archive-action" to="/resume">View résumé</Link>
  </>
  if (page === 'resume') return <>
    <PageHeading title="Résumé." kicker="Maya Berzosa" />
    <Details fields={[[ 'Education', 'UX Design, DePaul University'], ['Expected graduation', '2028']]} />
    {profile.resume ? <a className="archive-action" href={assetUrl(profile.resume)} download>Download résumé (PDF)</a> : <p className="archive-empty">I haven’t added a downloadable résumé yet.</p>}
  </>
  return <>
    <PageHeading title="Let's connect." description="I'm currently looking for an internship where I can apply what I've been learning at DePaul to design problems outside the classroom." />
    {profile.email && <a className="archive-action" href={`mailto:${profile.email}`}>Email Maya</a>}
    {profile.linkedin && <a className="archive-action" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">LinkedIn <ArrowIcon /></a>}
    {!profile.email && !profile.linkedin && <p className="archive-empty">Direct contact details will be added here.</p>}
  </>
}

export function MissingPage() {
  return <><PageHeading title="This page isn’t in the archive." /><Link className="archive-action" to="/work">Browse the creative archive</Link></>
}
