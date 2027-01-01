import { describe, expect, it } from "vitest"
import { routing } from "@/i18n/routing"
import { localizedAlternates } from "@/lib/seo"

describe("routing", () => {
  it("não detecta o idioma do navegador", () => {
    expect(routing.localeDetection).toBe(false)
    expect(routing.defaultLocale).toBe("en")
  })
})

describe("localizedAlternates", () => {
  it("usa o endereço da própria página em inglês", () => {
    expect(localizedAlternates("en", "/blog")).toEqual({
      canonical: "/blog",
      languages: { en: "/blog", pt: "/pt/blog" },
    })
  })

  it("usa o prefixo /pt em português", () => {
    expect(localizedAlternates("pt", "/blog").canonical).toBe("/pt/blog")
  })

  it("trata a página inicial sem barra duplicada", () => {
    const alternates = localizedAlternates("pt", "/")
    expect(alternates.canonical).toBe("/pt")
    expect(alternates.languages.en).toBe("/")
  })
})
