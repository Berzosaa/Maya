import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'

const mobileQuery = '(max-width: 48rem)'

export function SiteNavigation({ children }: { children: ReactNode }) {
  const id = useId()
  const toggle = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const [openedAt, setOpenedAt] = useState<string>()
  const [mobile, setMobile] = useState(() => matchMedia(mobileQuery).matches)
  const open = mobile && openedAt === location.key

  useEffect(() => {
    const query = matchMedia(mobileQuery)
    const update = () => {
      setMobile(query.matches)
      setOpenedAt(undefined)
    }
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  function close(restoreFocus = false) {
    setOpenedAt(undefined)
    if (restoreFocus) toggle.current?.focus({ preventScroll: true })
  }

  return (
    <div className="site-menu" data-open={open}
      onBlur={event => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) close()
      }}
      onKeyDown={event => {
        if (!open || event.key !== 'Escape') return
        event.preventDefault()
        close(true)
      }}
    >
      <button
        className="menu-toggle"
        type="button"
        ref={toggle}
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => open ? close() : setOpenedAt(location.key)}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" />
        </svg>
      </button>
      <nav id={id} className="site-menu-links" aria-label="Main navigation" inert={mobile && !open}
        onClick={event => {
          const link = (event.target as HTMLElement).closest('a')
          if (open && link) close(Boolean(link.hash && !link.hash.startsWith('#/')))
        }}
      >
        {children}
      </nav>
    </div>
  )
}
