export const velvetOrchid = [
  ['Off-white', '#F2ECE3'], ['Blackened plum', '#211319'], ['Deep velvet plum', '#4C1535'],
  ['Berry wine', '#792341'], ['Botanical olive', '#4B541D'], ['Antique chartreuse', '#9A963B'],
] as const

export const projectStatuses = ['Exploring', 'In development', 'Case study ready', 'Archived'] as const
export type ProjectStatus = typeof projectStatuses[number]

export type Asset = { path: string; alt: string; caption?: string }
export type Resource = { label: string; url: string }
export type Entry = { paragraphs?: string[]; images?: Asset[]; links?: Resource[] }

export type Comparison = { before: Asset; after: Asset }
export type ProjectNote = { title: string; text: string }
export type ProjectMilestone = ProjectNote & { date?: string }
export type Prototype = Resource & { preview?: Asset; embedUrl?: string }

export const portfolioStudy = [
  { title: 'Original concepts', prompt: 'Early directions and the ideas I considered.' },
  { title: 'Personal branding and moodboards', prompt: 'References that helped me find a visual direction for the site.' },
  { title: 'Color palette experiments', prompt: 'Palette studies and notes on how the colors work together.' },
  { title: 'Responsive design challenges', prompt: 'Layout decisions I made after looking at the site on different screens.' },
  { title: 'Accessibility testing', prompt: 'Checks, findings, and what I changed after testing.' },
  { title: 'Before-and-after iterations', prompt: 'Versions I want to compare and what changed between them.' },
  { title: 'Interaction design decisions', prompt: 'Notes on why an interaction works the way it does.' },
  { title: 'Personal reflections', prompt: 'What I learned and what I want to revisit.' },
] satisfies { title: string; prompt: string; entry?: Entry; comparison?: Comparison }[]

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
  prototypes?: Prototype[]
  comparison?: Comparison
  annotations?: ProjectNote[]
  milestones?: ProjectMilestone[]
  journal?: ProjectNote[]
  summary?: string
  skills?: string[]
  methods?: string[]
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
