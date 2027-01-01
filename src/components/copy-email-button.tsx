"use client"

import { useTranslations } from "next-intl"
import { useState } from "react"
import { site } from "@/lib/data/site"

export function CopyEmailButton() {
  const t = useTranslations("contact")
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      return
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <button
      type="button"
      onClick={() => {
        void copyEmail()
      }}
      aria-live="polite"
      className="link cursor-pointer text-muted-foreground hover:text-foreground"
    >
      {copied ? t("emailCopied") : t("copyEmail")}
    </button>
  )
}
