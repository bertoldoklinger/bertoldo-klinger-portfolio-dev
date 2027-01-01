import type { Metadata } from "next"
import { hasLocale } from "next-intl"
import { routing, type Locale } from "@/i18n/routing"
import { site } from "@/lib/data/site"

export function localizedPath(locale: Locale, path: string): string {
  if (locale === routing.defaultLocale) return path
  return path === "/" ? `/${locale}` : `/${locale}${path}`
}

export function localizedAlternates(locale: Locale, path: string) {
  return {
    canonical: localizedPath(locale, path),
    languages: {
      en: localizedPath("en", path),
      pt: localizedPath("pt", path),
    },
  }
}

export function pageMetadata(
  requestedLocale: string,
  path: string,
  { title, description }: { title: string; description: string },
): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const locale = hasLocale(routing.locales, requestedLocale)
    ? requestedLocale
    : routing.defaultLocale
  const alternates = localizedAlternates(locale, path)
  const images = [
    {
      url: localizedPath(locale, "/opengraph-image"),
      width: 1200,
      height: 630,
      alt: `${site.name} — Software Engineer`,
    },
  ]

  return {
    alternates,
    openGraph: {
      type: "website",
      locale,
      url: alternates.canonical,
      siteName: site.name,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  }
}
