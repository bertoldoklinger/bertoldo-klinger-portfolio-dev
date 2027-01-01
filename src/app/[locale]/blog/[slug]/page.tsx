import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"
import { MDXRemote } from "next-mdx-remote-client/rsc"
import { Link } from "@/i18n/navigation"
import { routing } from "@/i18n/routing"
import { getAllPosts, getPostBySlug } from "@/lib/blog"
import { pageMetadata, toLocale } from "@/lib/seo"
import { formatDate } from "@/lib/utils"

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const post = await getPostBySlug(slug, toLocale(locale))
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    ...pageMetadata(locale, `/blog/${post.slug}`, post, {
      publishedTime: post.publishedAt,
      available: post.hasTranslation
        ? routing.locales
        : [routing.defaultLocale],
    }),
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const post = await getPostBySlug(slug, toLocale(locale))
  if (!post) notFound()

  const t = await getTranslations({ locale, namespace: "blog" })

  return (
    <div className="py-10 sm:py-16">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-3.5" />
        {t("backToBlog")}
      </Link>

      {post.contentLocale !== toLocale(locale) && (
        <p className="mt-8 rounded-md border border-border px-3 py-2 text-sm text-muted-foreground">
          {t("languageNotice")}
        </p>
      )}

      <p className="mt-8 font-mono text-xs text-muted-foreground">
        {t("publishedOn")} {formatDate(post.publishedAt, locale, "long")}
      </p>

      <article lang={post.contentLocale}>
        <header>
          <h1 className="mt-3 text-balance text-3xl font-medium tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 text-pretty text-muted-foreground">
            {post.description}
          </p>
        </header>

        <div className="prose prose-portfolio mt-10 max-w-none">
          <MDXRemote source={post.body} />
        </div>
      </article>
    </div>
  )
}
