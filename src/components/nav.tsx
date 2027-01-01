import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { CommandPaletteTrigger } from "@/components/command-palette-trigger"
import { LocaleToggle } from "@/components/locale-toggle"
import { ThemeToggle } from "@/components/theme-toggle"

export function Nav() {
  const t = useTranslations("nav")

  return (
    <header className="mx-auto flex w-full max-w-2xl items-center justify-between px-6 pt-5">
      <Link
        href="/"
        aria-label={t("home")}
        className="font-mono text-sm font-medium tracking-tight text-foreground transition-opacity hover:opacity-70"
      >
        bertoldoklinger
      </Link>

      <nav className="flex items-center gap-1">
        <Link
          href="/blog"
          className="inline-flex h-8 items-center px-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {t("blog")}
        </Link>
        <CommandPaletteTrigger />
        <LocaleToggle />
        <ThemeToggle />
      </nav>
    </header>
  )
}
