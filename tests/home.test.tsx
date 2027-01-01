import { NextIntlClientProvider } from "next-intl"
import type { ReactNode } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import en from "../messages/en.json"
import { Hero } from "@/components/sections/hero"
import { Timeline } from "@/components/sections/timeline"
import { Writing } from "@/components/sections/writing"

function render(node: ReactNode) {
  return renderToStaticMarkup(
    <NextIntlClientProvider locale="en" messages={en} timeZone="UTC">
      {node}
    </NextIntlClientProvider>,
  )
}

const text = (html: string) => html.replace(/<[^>]+>/g, "")

describe("página inicial", () => {
  it("mostra identidade e apresentação em inglês", () => {
    const html = render(<Hero />)
    expect(html.match(/<h1/g)).toHaveLength(1)
    expect(text(html)).toContain("Bertoldo Klinger")
    expect(text(html)).toContain("Software Engineer at CarltonOne")
    expect(text(html)).toContain(en.hero.intro)
    expect(text(html)).toContain(en.hero.focus)
  })

  it("mostra a foto com texto alternativo", () => {
    expect(render(<Hero />)).toContain('alt="Bertoldo Klinger"')
  })

  it("mostra CarltonOne e Sanar antes dos cargos resumidos", () => {
    const html = render(<Timeline />)
    const organizations = [...html.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map(
      (match) => text(match[1]),
    )
    expect(organizations).toEqual([
      "CarltonOne",
      "Sanar",
      "EMSERH",
      "R2 Tecnologia",
    ])
  })
})

describe("artigos recentes", () => {
  it("some quando não há posts", () => {
    expect(render(<Writing posts={[]} />)).toBe("")
  })
})
