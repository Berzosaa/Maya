import { useState, type CSSProperties } from 'react'

import { studioPalette } from './archiveData'
const initial = { surface: '#FFF5EC', ink: '#593213', action: '#B05215', label: '#FFF5EC', type: 'Editorial', style: 'Solid', state: 'Default', radius: 8, spacing: 16 }

function luminance(hex: string) {
  return [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16) / 255)
    .map(channel => channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4)
    .reduce((sum, channel, index) => sum + channel * [.2126, .7152, .0722][index], 0)
}

function ratio(first: string, second: string) {
  const a = luminance(first), b = luminance(second)
  return (Math.max(a, b) + .05) / (Math.min(a, b) + .05)
}

export function DesignLab() {
  const [settings, setSettings] = useState(initial)
  const update = <Key extends keyof typeof initial>(key: Key, value: typeof initial[Key]) => setSettings(previous => ({ ...previous, [key]: value }))
  const solid = settings.style === 'Solid'
  const fill = settings.state === 'Disabled' ? settings.surface : settings.action
  const foreground = solid && settings.state !== 'Disabled' ? settings.label : settings.action
  const background = solid ? fill : settings.surface
  const textRatio = ratio(settings.ink, settings.surface)
  const buttonRatio = ratio(foreground, background)
  const boundaryRatio = ratio(settings.action, settings.surface)
  const boundaryLabel = settings.style === 'Text' ? 'Text button against surface' : 'Button fill or outline against surface'
  const styles = {
    '--lab-surface': settings.surface, '--lab-ink': settings.ink, '--lab-action': settings.action,
    '--lab-button-fill': background, '--lab-button-text': foreground, '--lab-radius': settings.radius + 'px',
    '--lab-gap': settings.spacing + 'px',
  } as CSSProperties

  return (
    <section className="archive-entry design-lab" aria-labelledby="design-lab-title">
      <h2 id="design-lab-title">Design laboratory</h2>
      <p>Try changing one thing at a time to see what it does to the whole component.</p>
      <div className="lab-layout">
        <form className="lab-controls" onReset={event => { event.preventDefault(); setSettings(initial) }}>
          <fieldset>
            <legend>Semantic colors</legend>
            {([['surface', 'Surface'], ['ink', 'Body text'], ['action', 'Action color'], ['label', 'Solid button text']] as const).map(([key, label]) =>
              <label key={key}>{label}<select value={settings[key]} onChange={event => update(key, event.target.value)}>
                {studioPalette.map(([name, hex]) => <option key={hex} value={hex}>{name} {hex}</option>)}
              </select></label>
            )}
          </fieldset>
          <fieldset>
            <legend>Component settings</legend>
            {([['type', 'Typography', ['Editorial', 'Sans only', 'Serif only']], ['style', 'Button style', ['Solid', 'Outline', 'Text']], ['state', 'Button state', ['Default', 'Hover', 'Focus', 'Pressed', 'Disabled']]] as const).map(([key, label, options]) =>
              <label key={key}>{label}<select value={settings[key]} onChange={event => update(key, event.target.value)}>
                {options.map(option => <option key={option}>{option}</option>)}
              </select></label>
            )}
            <label>Corner radius ({settings.radius}px)<input type="range" min="0" max="28" value={settings.radius} onChange={event => update('radius', event.target.valueAsNumber)} /></label>
            <label>Spacing ({settings.spacing}px)<input type="range" min="8" max="32" value={settings.spacing} onChange={event => update('spacing', event.target.valueAsNumber)} /></label>
          </fieldset>
          <button type="reset" className="feature-button">Reset laboratory</button>
        </form>
        <div>
          <div className="lab-sample" style={styles} data-type={settings.type} aria-hidden="true">
            <p className="lab-sample-title">Layout study</p>
            <p>A small change can make an interface easier to read.</p>
            <span className="lab-button-sample" data-style={settings.style} data-state={settings.state}>View study</span>
          </div>
          <div className="lab-results" aria-live="polite" aria-atomic="true">
            <p>Body text {textRatio.toFixed(2)}:1. {textRatio >= 4.5 ? 'Meets' : 'Below'} 4.5:1.</p>
            <p>Button text {buttonRatio.toFixed(2)}:1. {settings.state === 'Disabled' ? 'Inactive controls are exempt.' : (buttonRatio >= 4.5 ? 'Meets' : 'Below') + ' 4.5:1.'}</p>
            <p>{boundaryLabel} {boundaryRatio.toFixed(2)}:1. {settings.style === 'Text' || settings.state === 'Disabled' ? '' : (boundaryRatio >= 3 ? 'Meets' : 'Below') + ' 3:1.'}</p>
            {settings.state === 'Focus' && <p>Focus outline {boundaryRatio.toFixed(2)}:1 against the surface. {boundaryRatio >= 3 ? 'Meets' : 'Below'} 3:1.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
