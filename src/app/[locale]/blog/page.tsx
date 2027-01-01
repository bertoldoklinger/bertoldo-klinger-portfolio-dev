import type { Metadata } from "next"
import { useTranslations } from "next-intl"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { PostList } from "@/components/post-list"
import { getAllPosts, type Post } from "@/lib/blog"
import { pageMetadata, toLocale } from "@/lib/seo"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "blog" })
  const title = t("title")
  const description = t("description")
  return {
    title,
    description,
    ...pageMetadata(locale, "/blog", { title, description }),
  }
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const posts = await getAllPosts(toLocale(locale))

  return <BlogList posts={posts} />
}

function BlogList({ posts }: { posts: Post[] }) {
  const t = useTranslations("blog")

  return (
    <section className="py-10 sm:py-16">
      <header className="mb-10">
        <h1 className="text-4xl font-medium tracking-tight">{t("title")}</h1>
        <p className="mt-3 text-pretty text-muted-foreground">
          {t("description")}
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t("empty")}</p>
      ) : (
        <PostList posts={posts} headingLevel="h2" />
      )}
    </section>
  )
}
