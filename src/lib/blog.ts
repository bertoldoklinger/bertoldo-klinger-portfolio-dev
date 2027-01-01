import fs from "node:fs/promises"
import path from "node:path"
import matter from "gray-matter"
import { routing, type Locale } from "@/i18n/routing"

export type PostFrontmatter = {
  title: string
  description: string
  publishedAt: string
}

export type Post = PostFrontmatter & {
  slug: string
  body: string
  contentLocale: Locale
  hasTranslation: boolean
}

type PostFile = PostFrontmatter & {
  slug: string
  locale: Locale
  body: string
}

const POSTS_DIR = path.join(process.cwd(), "content", "posts")
const FILE_NAME = /^(.+?)(\.pt)?\.mdx?$/
const RECENT_LIMIT = 3

async function readPostsDir(dir: string): Promise<string[]> {
  try {
    return await fs.readdir(dir)
  } catch {
    return []
  }
}

function requiredText(value: unknown, field: string, file: string): string {
  if (typeof value === "string" && value.trim() !== "") return value
  throw new Error(`${file}: missing "${field}" in the frontmatter`)
}

function requiredDate(value: unknown, file: string): string {
  const text =
    value instanceof Date ? value.toISOString().slice(0, 10) : String(value)
  const date = new Date(`${text}T00:00:00Z`)
  if (!Number.isNaN(date.getTime()) && date.toISOString().startsWith(text)) {
    return text
  }
  throw new Error(`${file}: "publishedAt" must be a valid YYYY-MM-DD date`)
}

async function readPostFile(
  dir: string,
  file: string,
): Promise<PostFile | null> {
  const match = FILE_NAME.exec(file)
  if (!match) return null

  const raw = await fs.readFile(path.join(dir, file), "utf-8")
  const parsed = matter(raw)
  const data: Record<string, unknown> = parsed.data
  if (data.draft) return null

  return {
    slug: match[1],
    locale: match[2] ? "pt" : routing.defaultLocale,
    title: requiredText(data.title, "title", file),
    description: requiredText(data.description, "description", file),
    publishedAt: requiredDate(data.publishedAt, file),
    body: parsed.content,
  }
}

export async function getAllPosts(
  locale: Locale = routing.defaultLocale,
  dir: string = POSTS_DIR,
): Promise<Post[]> {
  const names = await readPostsDir(dir)
  const files = (
    await Promise.all(names.map((name) => readPostFile(dir, name)))
  ).filter((file) => file !== null)

  return files
    .filter((file) => file.locale === routing.defaultLocale)
    .map((original) => {
      const translation = files.find(
        (file) => file.slug === original.slug && file.locale === "pt",
      )
      const shown = locale === "pt" && translation ? translation : original
      return {
        slug: original.slug,
        title: shown.title,
        description: shown.description,
        publishedAt: original.publishedAt,
        body: shown.body,
        contentLocale: shown.locale,
        hasTranslation: translation !== undefined,
      }
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export async function getPostBySlug(
  slug: string,
  locale: Locale = routing.defaultLocale,
  dir: string = POSTS_DIR,
): Promise<Post | null> {
  const posts = await getAllPosts(locale, dir)
  return posts.find((post) => post.slug === slug) ?? null
}

export async function getRecentPosts(
  locale: Locale,
  dir: string = POSTS_DIR,
): Promise<Post[]> {
  const posts = await getAllPosts(locale, dir)
  return posts.slice(0, RECENT_LIMIT)
}
