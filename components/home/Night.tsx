import dynamic from "next/dynamic";
import w0a from "./img/most-ng-1600.avif";
import w0 from "./img/most-ng-1600.webp";
import w1a from "./img/most-ng-1920.avif";
import w1 from "./img/most-ng-1920.webp";
import w2a from "./img/most-ng-2400.avif";
import w2 from "./img/most-ng-2400.webp";
import w3a from "./img/most-ng-2880.avif";
import w3 from "./img/most-ng-2880.webp";
import s0a from "./img/most-ngu-900.avif";
import s0 from "./img/most-ngu-900.webp";
import s1a from "./img/most-ngu-1240.avif";
import s1 from "./img/most-ngu-1240.webp";
import s2a from "./img/most-ngu-1595.avif";
import s2 from "./img/most-ngu-1595.webp";

const Vatromet = dynamic(
  () => {
    const load = () => import("./Vatromet").then((m) => m.Vatromet);
    return load().catch(() => new Promise((r) => { setTimeout(r, 2500); }).then(load)).catch(() => () => null);
  },
  { ssr: false },
);

export function Night({ alt, wide, small, fire }: { alt: string; wide: string; small: string; fire: boolean }) {
  return (
    <div className="hr-pic">
      <picture>
        <source media="(min-aspect-ratio: 3/4)" type="image/avif" srcSet={`${w0a.src} 1600w, ${w1a.src} 1920w, ${w2a.src} 2400w, ${w3a.src} 2880w`} sizes={wide} />
        <source media="(min-aspect-ratio: 3/4)" type="image/webp" srcSet={`${w0.src} 1600w, ${w1.src} 1920w, ${w2.src} 2400w, ${w3.src} 2880w`} sizes={wide} />
        <source type="image/avif" srcSet={`${s0a.src} 900w, ${s1a.src} 1240w, ${s2a.src} 1595w`} sizes={small} />
        <img src={s0.src} srcSet={`${s0.src} 900w, ${s1.src} 1240w, ${s2.src} 1595w`} sizes={small} alt={alt} fetchPriority="high" decoding="async" draggable={false} />
      </picture>
      {fire && <Vatromet />}
    </div>
  );
}
