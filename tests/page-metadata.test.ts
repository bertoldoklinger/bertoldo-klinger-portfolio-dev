import { describe, expect, it } from "vitest"
import { pageMetadata } from "@/lib/seo"

const meta = { title: "Writing", description: "Notes" }

describe("pageMetadata", () => {
  it("mantém a imagem de compartilhamento na página", () => {
    const { openGraph } = pageMetadata("pt", "/blog", meta)
    expect(openGraph?.images).toMatchObject([{ url: "/pt/opengraph-image" }])
  })

  it("usa título próprio no cartão do Twitter", () => {
    expect(pageMetadata("en", "/blog", meta).twitter).toMatchObject(meta)
  })

  it("trata um idioma desconhecido como inglês", () => {
    expect(pageMetadata("xx", "/blog", meta).alternates?.canonical).toBe("/blog")
  })
})
