import { useTranslations } from "next-intl"
import { CopyEmailButton } from "@/components/copy-email-button"
import { Section } from "@/components/sections/section"
import { site } from "@/lib/data/site"

export function Contact() {
  const t = useTranslations("contact")
  const links = [
    { label: t("openEmail"), href: `mailto:${site.email}`, external: false },
    { label: t("github"), href: site.github, external: true },
    { label: t("linkedin"), href: site.linkedin, external: true },
  ]

  return (
    <Section id="contact" heading={t("heading")}>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              className="link text-foreground"
            >
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <CopyEmailButton />
        </li>
      </ul>
    </Section>
  )
}
