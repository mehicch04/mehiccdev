export const PHONE_DISPLAY = "+387 62 784 029";
export const PHONE_DIAL    = "+38762784029";
export const WHATSAPP      = "38762784029";

export const WA_PREFILL = {
  bs: "Pozdrav, pišem sa sajta mehiccdev. Zanima me ",
  en: "Hi, I'm writing from the mehiccdev website. I'm interested in ",
};

export function waLink(lang: string) {
  if (!WHATSAPP) return null;
  const text = lang === "en" ? WA_PREFILL.en : WA_PREFILL.bs;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}
