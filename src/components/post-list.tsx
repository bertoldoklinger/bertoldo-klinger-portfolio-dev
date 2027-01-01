import { useLocale } from "next-intl"
import { Link } from "@/i18n/navigation"
import type { Post } from "@/lib/blog"
import { formatDate } from "@/lib/utils"

export function PostList({
  posts,
  headingLevel: Heading,
}: {
  posts: Post[]
  headingLevel: "h2" | "h3"
}) {
  const locale = useLocale()

  return (
    <ul className="space-y-6">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="group block">
            <p className="font-mono text-xs text-muted-foreground">
              {formatDate(post.publishedAt, locale)}
            </p>
            <div lang={post.contentLocale}>
              <Heading className="link mt-1 inline-block font-medium text-foreground group-hover:decoration-current">
                {post.title}
              </Heading>
              <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                {post.description}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
