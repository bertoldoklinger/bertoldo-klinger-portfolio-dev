import { useTranslations } from "next-intl"
import { Section } from "@/components/sections/section"
import { books, hasBooks, type Book } from "@/lib/data/books"

export function Books() {
  const t = useTranslations("books")

  if (!hasBooks(books)) return null

  return (
    <Section id="books" heading={t("heading")}>
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {books.map((book) => (
          <li key={book.id}>
            {book.url ? (
              <a
                href={book.url}
                target="_blank"
                rel="noreferrer"
                className="block transition-opacity hover:opacity-80"
              >
                <Cover book={book} />
              </a>
            ) : (
              <Cover book={book} />
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Cover({ book }: { book: Book }) {
  return (
    <div
      lang="en"
      className="flex aspect-[2/3] flex-col justify-between gap-2 overflow-hidden rounded-md border border-border bg-muted p-2.5"
    >
      <p
        title={book.title}
        className="line-clamp-5 text-xs font-medium leading-snug break-words hyphens-auto text-foreground sm:text-sm"
      >
        {book.title}
      </p>
      <p className="font-mono text-[10px] leading-snug text-muted-foreground">
        {book.authors.join(", ")}
      </p>
    </div>
  )
}
