import { useTranslations } from "next-intl"
import { PostList } from "@/components/post-list"
import { Section } from "@/components/sections/section"
import { Link } from "@/i18n/navigation"
import type { Post } from "@/lib/blog"

export function Writing({ posts }: { posts: Post[] }) {
  const t = useTranslations("blog")

  if (posts.length === 0) return null

  return (
    <Section id="writing" heading={t("title")}>
      <PostList posts={posts} headingLevel="h3" />
      <Link href="/blog" className="link mt-6 inline-block text-sm">
        {t("seeAll")}
      </Link>
    </Section>
  )
}
