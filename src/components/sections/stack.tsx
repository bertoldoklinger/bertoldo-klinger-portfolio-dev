import { useTranslations } from "next-intl"
import { Section } from "@/components/sections/section"
import { stack } from "@/lib/data/stack"

export function Stack() {
  const t = useTranslations("stack")

  return (
    <Section id="stack" heading={t("heading")}>
      <dl className="grid grid-cols-1 gap-x-6 text-sm sm:grid-cols-[11rem_1fr] sm:gap-y-3">
        {stack.map((group) => (
          <div key={group.id} className="contents">
            <dt className="text-muted-foreground">
              {t(`groups.${group.id}`)}
            </dt>
            <dd className="mb-3 text-foreground sm:mb-0">
              {group.items.join(" · ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
