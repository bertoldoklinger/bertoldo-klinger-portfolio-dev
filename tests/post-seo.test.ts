import { describe, expect, it } from "vitest"
import sitemap from "@/app/sitemap"
import { routing } from "@/i18n/routing"
import { localizedAlternates, pageMetadata } from "@/lib/seo"

describe("post sem tradução", () => {
  it("aponta a página PT para o inglês, sem alternate pt", () => {
    expect(localizedAlternates("pt", "/blog/a", ["en"])).toEqual({
      canonical: "/blog/a",
      languages: { en: "/blog/a" },
    })
  })

  it("não anuncia alternates no cabeçalho HTTP", () => {
    expect(routing.alternateLinks).toBe(false)
  })

  it("não entra no sitemap em português", async () => {
    const urls = (await sitemap()).map((entry) => entry.url)
    const slug = "/blog/notes-on-architectural-tradeoffs"
    expect(urls.some((url) => url.endsWith(slug))).toBe(true)
    expect(urls.some((url) => url.endsWith(`/pt${slug}`))).toBe(false)
  })

  it("descreve o post como artigo no Open Graph", () => {
    const { openGraph } = pageMetadata(
      "en",
      "/blog/a",
      { title: "A", description: "d" },
      { publishedTime: "2026-01-01" },
    )
    expect(openGraph).toMatchObject({
      type: "article",
      publishedTime: "2026-01-01",
    })
  })
})
