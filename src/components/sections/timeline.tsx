import { useLocale, useTranslations } from "next-intl"
import { Section } from "@/components/sections/section"
import { experience, type ExperienceEntry } from "@/lib/data/experience"
import { formatMonthYear } from "@/lib/utils"

export function Timeline() {
  const t = useTranslations("timeline")

  return (
    <Section id="timeline" heading={t("heading")}>
      <ol className="space-y-8">
        {experience.map((entry) => (
          <TimelineItem key={entry.id} entry={entry} />
        ))}
      </ol>
    </Section>
  )
}

function TimelineItem({ entry }: { entry: ExperienceEntry }) {
  const t = useTranslations("timeline")
  const locale = useLocale()
  const lang = locale === "pt" ? "pt" : "en"
  const end = entry.end ? formatMonthYear(entry.end, locale) : t("present")
  const details = [
    `${formatMonthYear(entry.start, locale)} — ${end}`,
    t(`location.${entry.locationKey}`),
    ...(entry.remote ? [t("remote")] : []),
  ]

  return (
    <li>
      <div className="flex flex-wrap items-baseline gap-x-2">
        <h3 className="font-medium text-foreground">
          {entry.orgUrl ? (
            <a
              href={entry.orgUrl}
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              {entry.org}
            </a>
          ) : (
            entry.org
          )}
        </h3>
        <p className="text-sm text-muted-foreground">{entry.role[lang]}</p>
      </div>
      <p className="mt-1 font-mono text-xs text-muted-foreground">
        {details.join(" · ")}
      </p>
      <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
        {entry.summary[lang]}
      </p>
      {entry.featured && (
        <p className="mt-2 font-mono text-xs leading-relaxed text-foreground/80">
          {entry.stack.join(" · ")}
        </p>
      )}
    </li>
  )
}
