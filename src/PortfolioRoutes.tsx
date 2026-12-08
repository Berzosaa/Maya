import { useEffect, useRef, type ComponentType, type ReactNode } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { HashRouter, Link, matchPath, useLocation, useNavigationType } from 'react-router'
import { ease, MotionEnabled } from './PortfolioMotion'

export type ProjectPage = { slug: string; Page: ComponentType }

function Pages({ children, projects, enabled }: { children: ReactNode; projects: ProjectPage[]; enabled: boolean }) {
  const location = useLocation()
  const navigation = useNavigationType()
  const slug = matchPath('/projects/:slug', location.pathname)?.params.slug
  const project = projects.find(item => item.slug === slug)
  const projectMain = useRef<HTMLElement>(null)
  const previousProject = useRef<string | undefined>(undefined)

  useEffect(() => {
    if (project) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      projectMain.current?.focus({ preventScroll: true })
    } else if (previousProject.current && navigation !== 'POP') {
      const heading = document.getElementById('archive-heading')
      heading?.scrollIntoView({ behavior: 'instant' })
      heading?.focus({ preventScroll: true })
    }
    previousProject.current = project?.slug
  }, [project, navigation])

  const Page = project?.Page
  return (
    <motion.div
      key={project?.slug ?? 'homepage'}
      initial={enabled && (project || previousProject.current) ? { opacity: 0.65, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: enabled ? 0.32 : 0, ease }}
    >
      {Page
        ? <main ref={projectMain} tabIndex={-1}>
            <Link className="project-return" to="/work">← Back to the creative archive</Link>
            <Page />
          </main>
        : children}
    </motion.div>
  )
}

export function PortfolioRoutes({ enabled, projects, children }: { enabled: boolean; projects: ProjectPage[]; children: ReactNode }) {
  return (
    <MotionEnabled.Provider value={enabled}>
      <MotionConfig reducedMotion={enabled ? 'user' : 'always'}>
        <HashRouter>
          <Pages enabled={enabled} projects={projects}>{children}</Pages>
        </HashRouter>
      </MotionConfig>
    </MotionEnabled.Provider>
  )
}
