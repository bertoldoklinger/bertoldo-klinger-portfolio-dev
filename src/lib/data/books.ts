export type Book = {
  id: string
  title: string
  authors: string[]
  url?: string
}

export const books: Book[] = [
  {
    id: "fundamentals-of-software-architecture",
    title: "Fundamentals of Software Architecture",
    authors: ["Mark Richards", "Neal Ford"],
  },
]

export function hasBooks(list: Book[]): boolean {
  return list.length > 0
}
