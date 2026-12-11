export const projectStatuses = ['Exploring', 'In development', 'Case study ready', 'Archived'] as const
export type ProjectStatus = typeof projectStatuses[number]

export type Asset = { path: string; alt: string; caption?: string }
export type Resource = { label: string; url: string }
export type Entry = { paragraphs?: string[]; images?: Asset[]; links?: Resource[] }

export const studySections = [
  ['context', 'Context and constraints'],
  ['problem', 'Problem statement'],
  ['research', 'Research and discovery'],
  ['informationArchitecture', 'Information architecture'],
  ['userFlows', 'User flows'],
  ['wireframes', 'Sketches and wireframes'],
  ['designSystem', 'Design system'],
  ['decisions', 'Design decisions'],
  ['iterations', 'Iterations'],
  ['accessibility', 'Accessibility considerations'],
  ['testing', 'Testing'],
  ['outcomes', 'Outcomes'],
  ['reflection', 'Reflection'],
  ['nextSteps', 'Next steps'],
] as const

export type Project = {
  id: string
  slug: string
  name: string
  title: string
  description?: string
  category?: string
  status: ProjectStatus
  theme: 'venus' | 'care' | 'orbit'
  thumbnail?: Asset
  artifact?: Asset
  gallery?: Asset[]
  colors?: string[]
  role?: string
  team?: string
  timeline?: string
  tools?: string[]
  purpose?: string
  contribution?: string
  outcome?: string
  prototypes?: Resource[]
  study?: Partial<Record<typeof studySections[number][0], Entry>>
}

export const projects: Project[] = [
  { id: '01', slug: 'venus', name: 'VENUS', title: 'PMDD & Menstrual Health', status: 'Exploring', theme: 'venus' },
  { id: '02', slug: 'daily-care', name: 'Daily care', title: 'Medication Management', status: 'Exploring', theme: 'care' },
  { id: '03', slug: 'orbit', name: 'Orbit', title: 'Astrology & Self-Discovery', status: 'Exploring', theme: 'orbit' },
]

export type StudioEntry = { slug: string; title: string; summary?: string; content?: Entry }
export const experiments: StudioEntry[] = []
export const studioNotes: StudioEntry[] = []

export const profile: { email?: string; linkedin?: string; resume?: string; portrait?: Asset; lifestyle?: Asset } = {
  linkedin: 'https://www.linkedin.com/in/berzosa-m/',
}

export function assetUrl(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '')
}
