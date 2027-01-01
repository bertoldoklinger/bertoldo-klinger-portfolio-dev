export type Project = {
  id: string
  name: string
  description: {
    en: string
    pt: string
  }
  href: string
  sourceUrl?: string
  stack: string[]
  /** Highlight on the projects grid (renders larger) */
  featured?: boolean
}

export const projects: Project[] = []

export function hasProjects(list: Project[]): boolean {
  return list.length > 0
}
