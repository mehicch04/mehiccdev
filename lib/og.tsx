import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

type Og = { h: string; sub: string; phone: string };

const root = process.cwd();
const asset = (p: string) => readFile(join(root, p));

export async function renderOg({ h, sub, phone }: Og) {
  const [w800, w500, img, mark] = await Promise.all([
    asset("assets/og/inter-800.ttf"),
    asset("assets/og/inter-500.ttf"),
    asset(`public/og/${phone}`),
    asset("public/brand/mehiccdev-pecat-mali.svg"),
  ]);
  const src = `data:image/jpeg;base64,${img.toString("base64")}`;
  const markSrc = `data:image/svg+xml;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: "Inter", background: "#E8EEF6", color: "#0F172A", position: "relative" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 60px 72px", width: 780 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src={markSrc} alt="" width={56} height={56} />
            <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: -1.2 }}>
              <span>mehicc</span>
              <span style={{ color: "#DC2626" }}>dev</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 72, fontWeight: 800, letterSpacing: -3, lineHeight: 1.02, maxWidth: 660 }}>{h}</div>
            <div style={{ display: "flex", marginTop: 28, fontSize: 28, fontWeight: 500, color: "#3C4A61", lineHeight: 1.4, maxWidth: 620 }}>{sub}</div>
          </div>
        </div>
        <div style={{ display: "flex", position: "absolute", right: 70, top: 110, width: 300, height: 600, padding: 10, borderRadius: 54, background: "#0F172A", boxShadow: "0 30px 60px -20px rgba(15,23,42,0.45)" }}>
          <div style={{ display: "flex", width: "100%", height: "100%", borderRadius: 44, overflow: "hidden", background: "#FFFFFF" }}>
            <img src={src} alt="" width={280} height={513} style={{ objectFit: "cover", objectPosition: "top" }} />
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Inter", data: w500, weight: 500, style: "normal" },
        { name: "Inter", data: w800, weight: 800, style: "normal" },
      ],
    }
  );
}
