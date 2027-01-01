import fs from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { getAllPosts, getPostBySlug, getRecentPosts } from "@/lib/blog"

let dir = ""

beforeEach(async () => {
  dir = await fs.mkdtemp(path.join(os.tmpdir(), "posts-"))
})

afterEach(async () => {
  await fs.rm(dir, { recursive: true, force: true })
})

function write(file: string, fields: Record<string, string> = {}) {
  const frontmatter = {
    title: `"${file}"`,
    description: '"d"',
    publishedAt: '"2026-01-01"',
    ...fields,
  }
  const lines = Object.entries(frontmatter)
    .filter(([, value]) => value !== "")
    .map(([key, value]) => `${key}: ${value}`)
  return fs.writeFile(
    path.join(dir, file),
    `---\n${lines.join("\n")}\n---\n\nbody\n`,
  )
}

describe("posts por idioma", () => {
  it("usa a tradução quando ela existe", async () => {
    await write("a.mdx")
    await write("a.pt.mdx")
    expect(await getPostBySlug("a", "pt", dir)).toMatchObject({
      title: "a.pt.mdx",
      contentLocale: "pt",
      hasTranslation: true,
    })
    expect(await getPostBySlug("a", "en", dir)).toMatchObject({
      title: "a.mdx",
      contentLocale: "en",
    })
  })

  it("usa o inglês quando não há tradução", async () => {
    await write("b.mdx")
    expect(await getPostBySlug("b", "pt", dir)).toMatchObject({
      contentLocale: "en",
      hasTranslation: false,
    })
  })

  it("lista cada post uma vez", async () => {
    await write("a.mdx")
    await write("a.pt.mdx")
    await write("b.mdx")
    const slugs = (await getAllPosts("pt", dir)).map((post) => post.slug)
    expect(slugs.sort()).toEqual(["a", "b"])
  })

  it("ignora tradução sem original em inglês", async () => {
    await write("c.pt.mdx")
    expect(await getPostBySlug("c", "pt", dir)).toBeNull()
  })

  it("não publica rascunhos", async () => {
    await write("d.mdx", { draft: "true" })
    expect(await getAllPosts("en", dir)).toEqual([])
    expect(await getPostBySlug("d", "en", dir)).toBeNull()
  })

  it("não mostra tradução em rascunho", async () => {
    await write("e.mdx")
    await write("e.pt.mdx", { draft: "true" })
    expect(await getPostBySlug("e", "pt", dir)).toMatchObject({
      contentLocale: "en",
      hasTranslation: false,
    })
  })

  it("limita os recentes a 3, do mais novo ao mais antigo", async () => {
    for (const month of ["02", "04", "01", "03"]) {
      await write(`m${month}.mdx`, { publishedAt: `"2026-${month}-01"` })
    }
    const recent = await getRecentPosts("en", dir)
    expect(recent.map((post) => post.slug)).toEqual(["m04", "m03", "m02"])
  })

  it("aceita data sem aspas", async () => {
    await write("f.mdx", { publishedAt: "2026-03-09" })
    expect((await getPostBySlug("f", "en", dir))?.publishedAt).toBe(
      "2026-03-09",
    )
  })

  it.each([
    ["título ausente", { title: "" }],
    ["descrição ausente", { description: "" }],
    ["data ausente", { publishedAt: "" }],
    ["data inválida", { publishedAt: '"2026-02-30"' }],
  ])("falha com o nome do arquivo: %s", async (_, fields) => {
    await write("ruim.mdx", fields)
    await expect(getAllPosts("en", dir)).rejects.toThrow("ruim.mdx")
  })
})
