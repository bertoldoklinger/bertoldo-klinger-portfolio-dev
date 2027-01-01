import { ImageResponse } from "next/og"
import { getTranslations } from "next-intl/server"
import { site } from "@/lib/data/site"

export const alt = "Bertoldo Klinger — Software Engineer"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "hero" })
  const title = t.markup("title", { company: (chunks) => chunks })

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        background: "#080808",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "96px",
        color: "#f2f2f2",
      }}
    >
      <div style={{ fontSize: "92px", letterSpacing: "-0.03em" }}>
        {site.name}
      </div>
      <div style={{ marginTop: "24px", fontSize: "38px", color: "#a3a3a3" }}>
        {title}
      </div>
      <div style={{ marginTop: "96px", fontSize: "24px", color: "#a3a3a3" }}>
        {new URL(site.url).host}
      </div>
    </div>,
    { ...size },
  )
}
