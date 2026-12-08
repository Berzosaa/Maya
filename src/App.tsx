import { motion, useReducedMotion } from 'framer-motion'
import { Link, NavLink, Route, Routes } from 'react-router'

export default function App() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      <header className="flex flex-wrap justify-between gap-4 border-b border-stone-300 pb-4">
        <Link to="/" className="font-semibold">Maya Berzosa</Link>
        <nav className="flex gap-5" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/projects">Projects</NavLink>
        </nav>
      </header>
      <main className="py-20">
        <Routes>
          <Route path="/" element={
            <motion.h1
              className="font-serif text-5xl"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              UX Portfolio
            </motion.h1>
          } />
          <Route path="/projects" element={
            <>
              <h1 className="font-serif text-5xl">Projects</h1>
              <p className="mt-4">Case studies coming soon.</p>
            </>
          } />
          <Route path="*" element={
            <>
              <h1 className="font-serif text-5xl">Page not found</h1>
              <Link to="/" className="mt-4 inline-block underline">Return home</Link>
            </>
          } />
        </Routes>
      </main>
    </div>
  )
}
