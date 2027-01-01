import type { Metadata } from "next"
import { hasLocale } from "next-intl"
import { routing, type Locale } from "@/i18n/routing"
import { site } from "@/lib/data/site"

export function toLocale(value: string): Locale {
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale
}

export function localizedPath(locale: Locale, path: string): string {
  if (locale === routing.defaultLocale) return path
  return path === "/" ? `/${locale}` : `/${locale}${path}`
}

export function localizedAlternates(
  locale: Locale,
  path: string,
  available: readonly Locale[] = routing.locales,
) {
  const canonicalLocale = available.includes(locale)
    ? locale
    : routing.defaultLocale

  return {
    canonical: localizedPath(canonicalLocale, path),
    languages: Object.fromEntries(
      available.map((item) => [item, localizedPath(item, path)]),
    ),
  }
}

export function pageMetadata(
  requestedLocale: string,
  path: string,
  { title, description }: { title: string; description: string },
  article?: { publishedTime: string; available?: readonly Locale[] },
): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const locale = toLocale(requestedLocale)
  const alternates = localizedAlternates(locale, path, article?.available)
  const images = [
    {
      url: localizedPath(locale, "/opengraph-image"),
      width: 1200,
      height: 630,
      alt: `${site.name} — Software Engineer`,
    },
  ]
  const shared = {
    locale,
    url: alternates.canonical,
    siteName: site.name,
    title,
    description,
    images,
  }

  return {
    alternates,
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.publishedTime,
        }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  }
}
