import { describe, expect, it } from "vitest"
import en from "../messages/en.json"
import pt from "../messages/pt.json"
import { experience } from "@/lib/data/experience"
import { hasProjects, type Project } from "@/lib/data/projects"
import { stack } from "@/lib/data/stack"

function keys(value: object, prefix = ""): string[] {
  return Object.entries(value).flatMap(([key, child]) =>
    typeof child === "object" && child !== null
      ? keys(child, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  )
}

describe("experience", () => {
  it("lista exatamente 4 cargos, do mais recente ao mais antigo", () => {
    expect(experience.map((entry) => entry.id)).toEqual([
      "carltonone",
      "sanar",
      "emserh",
      "r2-tecnologia",
    ])
  })

  it("tem resumo em EN e PT para todos", () => {
    for (const entry of experience) {
      expect(entry.summary.en.length).toBeGreaterThan(0)
      expect(entry.summary.pt.length).toBeGreaterThan(0)
    }
  })

  it("destaca só CarltonOne e Sanar", () => {
    const featured = experience.filter((entry) => entry.featured)
    expect(featured.map((entry) => entry.id)).toEqual(["carltonone", "sanar"])
  })

  it("usa a stack atual da CarltonOne", () => {
    expect(experience[0].stack).toEqual([
      "TypeScript",
      "NestJS",
      "Vue.js",
      "MySQL",
      "Redis",
      "Kafka",
      "Kubernetes",
      "Datadog",
    ])
  })
})

describe("conteúdo público", () => {
  it("en.json e pt.json têm as mesmas chaves", () => {
    expect(keys(pt).sort()).toEqual(keys(en).sort())
  })

  it("não cita números de resultado", () => {
    const content = JSON.stringify({ en, pt, experience, stack })
    expect(content).not.toMatch(/\bNPS\b|\d\s?%|\d\s?[KMB]\b|\d\+|\$\s?\d/)
  })
})

describe("projects", () => {
  it("não renderiza a seção com a lista vazia", () => {
    const project: Project = {
      id: "a",
      name: "A",
      description: { en: "a", pt: "a" },
      href: "https://example.com",
      stack: [],
    }
    expect(hasProjects([])).toBe(false)
    expect(hasProjects([project])).toBe(true)
  })
})
