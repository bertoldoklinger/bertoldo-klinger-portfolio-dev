import { describe, expect, it } from "vitest"
import en from "../messages/en.json"
import pt from "../messages/pt.json"
import { books, hasBooks } from "@/lib/data/books"

describe("books", () => {
  it("começa com o livro aprovado", () => {
    expect(books).toHaveLength(1)
    expect(books[0].title).toBe("Fundamentals of Software Architecture")
    expect(books[0].authors).toEqual(["Mark Richards", "Neal Ford"])
  })

  it("não renderiza a seção com a lista vazia", () => {
    expect(hasBooks([])).toBe(false)
  })

  it("tem título da seção nos dois idiomas", () => {
    expect(en.books.heading).toBe("Books")
    expect(pt.books.heading).toBe("Livros")
  })
})
