import localFont from "next/font/local";

export const mona = localFont({
  src: "../../app/fonts/mona-latin.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-mona",
  adjustFontFallback: "Arial",
  declarations: [
    { prop: "font-stretch", value: "100% 112%" },
    { prop: "unicode-range", value: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212" },
  ],
});

export const monaExt = localFont({
  src: "../../app/fonts/mona-ext.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-mona-ext",
  adjustFontFallback: false,
  declarations: [
    { prop: "font-stretch", value: "100% 112%" },
    { prop: "unicode-range", value: "U+0100-02BA,U+1E00-1E9F" },
  ],
});
