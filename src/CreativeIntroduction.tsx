import { useRef, useState } from 'react'
import { ArchiveImage } from './ArchiveImage'
import { studioPalette, type Asset } from './archiveData'
import './creativeDesk.css'

const deskDetails = {
  sketchbook: { title: 'Sketchbook', description: 'I use sketches to get an idea out of my head before I decide how it should work.', placeholder: 'Sketchbook pages will go here.' },
  palette: { title: 'Color studies', description: 'These are colors from the portfolio palette. I use them to see which parts of a composition draw attention first.', placeholder: 'Earlier palette experiments will go here.' },
  type: { title: 'Typography experiments', description: 'This specimen uses the serif and sans-serif from the portfolio so I can compare how they read at different sizes.', placeholder: 'More type specimens will go here.' },
  wireframe: { title: 'Wireframe explorations', description: 'The drawing on the desk is a layout study. It gives me a way to think about the order of a page before adding details.', placeholder: 'Project wireframes will go here.' },
  notes: { title: 'Field notes', description: 'I want a place to keep track of details I notice away from the screen.', placeholder: 'Field notes will go here.' },
}
type DeskArtifact = keyof typeof deskDetails

// Add approved studies here using paths relative to public/ and descriptive alt text.
const deskAssets: Partial<Record<DeskArtifact, Asset>> = {}

function Wireframe() {
  return (
    <svg className="desk-wireframe-drawing" viewBox="0 0 320 192" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M12 15 213 13l1 152-203 1zM12 34l202-1M24 23h28M165 23h34" />
        <path d="m25 48 107-1v59l-108 1zM28 101l101-53M26 50l103 53M143 51h56m-55 10h47m-47 10h38" />
        <path d="M145 86h35v14h-35zM25 121h53v30H25zm61 0h53v30H86zm61 0h53v30h-53z" />
        <path d="M29 127l43 19m18-19 43 19m18-19 42 19" opacity=".45" />
        <path d="M248 39q-8 0-8 8v111q0 8 8 8h47q8 0 8-8V47q0-8-8-8zm15 8h18m-33 11h47v37h-47zm2 47h42m-42 7h31m-31 8h37m-37 12h27v13h-27z" />
        <path d="M239 28q-25-18-49 10m1-8-3 10 10-2" stroke="var(--terracotta)" strokeLinecap="round" />
        <path d="M107 176q19 8 48 2M281 176q-19 6-32 0" stroke="var(--terracotta)" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function CreativeIntroduction() {
  const [selected, setSelected] = useState<DeskArtifact>('sketchbook')
  const dialog = useRef<HTMLDialogElement>(null)
  const returnFocus = useRef<HTMLButtonElement>(null)
  const item = deskDetails[selected]
  const artifactButton = (id: DeskArtifact, visible = false) =>
    <button type="button" className={visible ? 'desk-extra' : 'desk-artifact-hit'} aria-haspopup="dialog"
      onClick={event => {
        returnFocus.current = event.currentTarget
        setSelected(id)
        dialog.current?.showModal()
      }}>
      <span className={visible ? undefined : 'sr-only'}>{deskDetails[id].title}</span>
    </button>

  return (
    <section className="creative-desk" aria-labelledby="creative-introduction">
      <div className="desk-copy">
        <h2 className="desk-statement" id="creative-introduction">The way <em>I see design.</em></h2>
        <div className="desk-extras">{artifactButton('sketchbook', true)}{artifactButton('notes', true)}</div>
      </div>

      <div className="desk-composition">
        <div className="desk-paper desk-type">
          {artifactButton('type')}
          {deskAssets.type ? <ArchiveImage asset={deskAssets.type} className="desk-asset" /> : (
            <div className="desk-type-specimen" aria-hidden="true">
              <span className="desk-label">Type study</span>
              <span className="desk-type-large">Aa</span>
              <span className="desk-type-line">Type at different sizes.</span>
              <span className="desk-type-alphabet">abcdefg · 0123456</span>
            </div>
          )}
        </div>

        <div className="desk-paper desk-wireframe">
          {artifactButton('wireframe')}
          {deskAssets.wireframe ? <ArchiveImage asset={deskAssets.wireframe} className="desk-asset" /> : (
            <div className="desk-wireframe-sheet" aria-hidden="true">
              <span className="desk-label">Layout study</span>
              <Wireframe />
              <span className="desk-annotation desk-wire-note">What I notice first</span>
            </div>
          )}
        </div>

        <div className="desk-paper desk-palette">
          {artifactButton('palette')}
          {deskAssets.palette ? <ArchiveImage asset={deskAssets.palette} className="desk-asset" /> : (
            <div className="desk-palette-sheet" aria-hidden="true">
              <span className="desk-label">Palette</span>
              <div className="desk-swatches"><i /><i /><i /><i /><i /></div>
            </div>
          )}
        </div>
      </div>
      <dialog className="desk-dialog" ref={dialog} aria-labelledby="desk-dialog-title"
        onClose={() => returnFocus.current?.focus({ preventScroll: true })}>
        <form method="dialog"><button type="submit" className="feature-button">Close</button></form>
        <h2 id="desk-dialog-title">{item.title}</h2>
        <p>{item.description}</p>
        {deskAssets[selected] && <ArchiveImage key={selected} asset={deskAssets[selected]} />}
        {selected === 'wireframe' && <div className="desk-detail-sample"><Wireframe /></div>}
        {selected === 'type' && <div className="desk-detail-sample">
          <p className="desk-detail-type">Aa · Playfair Display</p><p>DM Sans · For body text and labels</p>
        </div>}
        {selected === 'palette' && <ul className="desk-detail-colors">
          {studioPalette.map(([name, hex]) => <li key={hex}><span style={{ background: hex }} aria-hidden="true" />{name} <code>{hex}</code></li>)}
        </ul>}
        {!deskAssets[selected] && <p className="archive-empty">{item.placeholder}</p>}
      </dialog>
    </section>
  )
}
