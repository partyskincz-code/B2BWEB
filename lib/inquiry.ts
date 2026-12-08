"use client";

import type { Lang } from "./i18n";
import { trackEvent } from "./analytics";
import { trackMetaEvent } from "@/components/MetaPixel";

const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "a2615ddf-cd67-44d7-8c12-0f7a731dd88b";

/** Web3Forms bere jedinou přílohu do 5 MB. Větší podklady patří do pole s odkazem. */
export const MAX_PRILOHA_MB = 5;
/** Rozpoznávací značka, ať formulář umí ukázat konkrétní hlášku místo obecné chyby. */
export const PRILOHA_PRILIS_VELKA = "PRILOHA_PRILIS_VELKA";

export async function submitInquiry(form: HTMLFormElement, lang: Lang, source: string, extra?: Record<string, string>) {
  if (!WEB3FORMS_KEY) throw new Error("Missing NEXT_PUBLIC_WEB3FORMS_KEY");
  const data = new FormData(form);
  for (const value of data.values()) {
    if (value instanceof File && value.size > MAX_PRILOHA_MB * 1024 * 1024) {
      trackEvent("inquiry_attachment_too_big", { source, lang });
      throw new Error(PRILOHA_PRILIS_VELKA);
    }
  }
  data.append("access_key", WEB3FORMS_KEY);
  data.append("from_name", "makethemoment.cz");
  data.append("subject", `Nová poptávka z webu – ${source}`);
  data.append("Jazyk webu", lang);
  data.append("Zdroj formuláře", source);
  Object.entries(extra ?? {}).forEach(([key, value]) => data.append(key, value));
  const email = data.get("email");
  if (typeof email === "string" && email) data.append("replyto", email);

  trackEvent("inquiry_submit_started", { source, lang });
  const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.success) {
    trackEvent("inquiry_submit_failed", { source, lang });
    throw new Error("Web3Forms rejected the submission");
  }
  trackEvent("inquiry_submit_succeeded", { source, lang });
  // Meta Pixel: poptávka = Lead (na tuto událost se optimalizují B2B kampaně)
  trackMetaEvent("Lead", { content_name: source, content_category: "poptavka", lang });
}
