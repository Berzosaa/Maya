import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { HashRouter, NavLink, matchPath, useLocation, useNavigationType } from 'react-router'
import { SiteNavigation } from './SiteNavigation'
import { ease, MotionEnabled } from './PortfolioMotion'
import { PortfolioOverview } from './PortfolioFeatures'
import { MissingPage, PortfolioStudyPage, ProfilePage, ProjectView, StudioPage, WorkPage } from './ArchiveContent'
import { experiments, projects, studioNotes } from './archiveData'

const navigationLinks = [
  ['/', 'Home'], ['/work', 'Work'], ['/playground', 'Playground'], ['/studio-notes', 'Studio Notes'],
  ['/about', 'About'], ['/resume', 'Résumé'], ['/contact', 'Contact'],
] as const
const homeSections = ['top', 'main', 'work', 'approach', 'about', 'contact']

function getPage(path: string) {
  if (path === '/work') return <WorkPage />
  if (path === '/overview') return <PortfolioOverview />
  if (path === '/studio-notes/portfolio') return <PortfolioStudyPage />
  if (path === '/about' || path === '/resume' || path === '/contact') return <ProfilePage page={path.slice(1) as 'about' | 'resume' | 'contact'} />
  const study = matchPath('/projects/:slug/case-study', path)
  const quick = matchPath('/projects/:slug', path)
  if (study || quick) {
    const slug = (study ?? quick)?.params.slug
    const project = projects.find(item => item.slug === slug)
    return project ? <ProjectView project={project} full={Boolean(study)} /> : <MissingPage />
  }
  for (const [root, entries] of [['/playground', experiments], ['/studio-notes', studioNotes]] as const) {
    if (path === root) return <StudioPage notes={root === '/studio-notes'} />
    const match = matchPath(`${root}/:slug`, path)
    if (match) {
      const entry = entries.find(item => item.slug === match.params.slug)
      return entry ? <StudioPage notes={root === '/studio-notes'} entry={entry} /> : <MissingPage />
    }
  }
  return <MissingPage />
}

function Pages({ home, enabled }: { home: ReactNode; enabled: boolean }) {
  const location = useLocation()
  const navigation = useNavigationType()
  const legacy = !window.location.hash.startsWith('#/') && homeSections.includes(location.pathname.slice(1))
  const homePage = location.pathname === '/' || legacy
  const pageKey = homePage ? 'home' : location.pathname
  const animatePage = enabled && pageKey !== '/overview'
  const current = useRef<string | undefined>(undefined)
  const entryKey = `${location.key}:${location.pathname}${location.search}`
  const currentEntry = useRef(entryKey)
  const positions = useRef(new Map<string, number>())
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    const remember = () => positions.current.set(currentEntry.current, window.scrollY)
    window.addEventListener('scroll', remember, { passive: true })
    return () => {
      window.history.scrollRestoration = previous
      window.removeEventListener('scroll', remember)
    }
  }, [])

  useLayoutEffect(() => {
    const changedPage = current.current !== pageKey
    current.current = pageKey
    currentEntry.current = entryKey
    if (legacy && !changedPage) return
    const targetId = legacy ? location.pathname.slice(1) : new URLSearchParams(location.search).get('section')
    const target = targetId && document.getElementById(targetId)
    const saved = positions.current.get(entryKey)
    if (navigation === 'POP' && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' })
    } else if (target) {
      target.scrollIntoView({ behavior: changedPage ? 'instant' : 'auto' })
      if (!legacy) {
        target.tabIndex = -1
        target.focus({ preventScroll: true })
      }
    } else if (changedPage || (homePage && !legacy)) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    if (!target && changedPage && !homePage) main.current?.focus({ preventScroll: true })
  }, [entryKey, homePage, legacy, location.pathname, location.search, navigation, pageKey])

  return (
    <motion.div
      key={pageKey}
      initial={animatePage && current.current !== undefined ? { opacity: 0.9 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: animatePage ? 0.24 : 0, ease }}
    >
      {homePage ? home : <>
        <a className="skip-link" href={`#${location.pathname}?section=main`}>Skip to content</a>
        <header className="archive-nav">
          <NavLink className="monogram" to="/" aria-label="Maya Berzosa, home">MB.</NavLink>
          <SiteNavigation>{navigationLinks.map(([path, label]) => <NavLink key={path} to={path} end={path !== '/playground' && path !== '/studio-notes'}>{label}</NavLink>)}</SiteNavigation>
        </header>
        <main className="archive-page" id="main" ref={main} tabIndex={-1}>{getPage(location.pathname)}</main>
      </>}
    </motion.div>
  )
}

export function PortfolioRoutes({ enabled, children, footer }: { enabled: boolean; children: ReactNode; footer: ReactNode }) {
  return (
    <MotionEnabled.Provider value={enabled}>
      <MotionConfig reducedMotion={enabled ? 'user' : 'always'}>
        <HashRouter>
          <Pages enabled={enabled} home={children} />
          {footer}
        </HashRouter>
      </MotionConfig>
    </MotionEnabled.Provider>
  )
}
