import Image from "next/image"
import { useTranslations } from "next-intl"
import { experience } from "@/lib/data/experience"
import { site } from "@/lib/data/site"

const currentEmployerUrl = experience.find(
  (entry) => entry.status === "present",
)?.orgUrl

export function Hero() {
  const t = useTranslations("hero")

  return (
    <section className="pt-10 pb-12 sm:pt-16">
      <Image
        src="/avatar.png"
        alt={site.name}
        width={72}
        height={72}
        loading="eager"
        className="size-18 rounded-full border border-border"
      />
      <h1 className="mt-6 text-balance text-4xl font-medium tracking-tight sm:text-5xl">
        {t("heading", { name: site.name })}
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">
        {t.rich("title", {
          company: (chunks) => (
            <a
              href={currentEmployerUrl}
              target="_blank"
              rel="noreferrer"
              className="link text-foreground"
            >
              {chunks}
            </a>
          ),
        })}
      </p>
      <div className="mt-6 space-y-4 text-pretty text-base leading-relaxed text-muted-foreground">
        <p>{t("intro")}</p>
        <p>{t("focus")}</p>
      </div>
    </section>
  )
}
