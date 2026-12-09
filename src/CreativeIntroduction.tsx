import { ArchiveImage } from './ArchiveImage'
import type { Asset } from './archiveData'
import './creativeDesk.css'

// Add approved studies here using paths relative to public/ and descriptive alt text.
const deskAssets: Partial<Record<'wireframe' | 'type' | 'palette', Asset>> = {}

function Wireframe() {
  return (
    <svg className="desk-wireframe-drawing" viewBox="0 0 320 192" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M12 15 213 13l1 152-203 1zM12 34l202-1M24 23h28M165 23h34" />
        <path d="m25 48 107-1v59l-108 1zM28 101l101-53M26 50l103 53M143 51h56m-55 10h47m-47 10h38" />
        <path d="M145 86h35v14h-35zM25 121h53v30H25zm61 0h53v30H86zm61 0h53v30h-53z" />
        <path d="M29 127l43 19m18-19 43 19m18-19 42 19" opacity=".45" />
        <path d="M248 39q-8 0-8 8v111q0 8 8 8h47q8 0 8-8V47q0-8-8-8zm15 8h18m-33 11h47v37h-47zm2 47h42m-42 7h31m-31 8h37m-37 12h27v13h-27z" />
        <path d="M239 28q-25-18-49 10m1-8-3 10 10-2" stroke="var(--plum)" strokeLinecap="round" />
        <path d="M107 176q19 8 48 2M281 176q-19 6-32 0" stroke="var(--plum)" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function CreativeIntroduction() {
  return (
    <section className="creative-desk" aria-labelledby="creative-introduction">
      <h2 className="desk-statement" id="creative-introduction">Design begins <em>with noticing.</em></h2>

      <div className="desk-composition">
        <div className="desk-paper desk-type">
          {deskAssets.type ? <ArchiveImage asset={deskAssets.type} className="desk-asset" /> : (
            <div className="desk-type-specimen" aria-hidden="true">
              <span className="desk-label">Type study</span>
              <span className="desk-type-large">Aa</span>
              <span className="desk-type-line">Observe. Look again.</span>
              <span className="desk-type-alphabet">abcdefg · 0123456</span>
            </div>
          )}
        </div>

        <div className="desk-paper desk-wireframe">
          {deskAssets.wireframe ? <ArchiveImage asset={deskAssets.wireframe} className="desk-asset" /> : (
            <div className="desk-wireframe-sheet" aria-hidden="true">
              <span className="desk-label">Layout study</span>
              <Wireframe />
              <span className="desk-annotation desk-wire-note">What catches my eye?</span>
            </div>
          )}
        </div>

        <div className="desk-paper desk-palette">
          {deskAssets.palette ? <ArchiveImage asset={deskAssets.palette} className="desk-asset" /> : (
            <div className="desk-palette-sheet" aria-hidden="true">
              <span className="desk-label">Palette</span>
              <div className="desk-swatches"><i /><i /><i /><i /><i /></div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
