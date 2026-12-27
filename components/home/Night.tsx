import dynamic from "next/dynamic";
import w1a from "./img/most-ng-1920.avif";
import w2a from "./img/most-ng-2880.avif";
import w1 from "./img/most-ng-1920.webp";
import w2 from "./img/most-ng-2880.webp";
import s1a from "./img/most-ngu-900.avif";
import s2a from "./img/most-ngu-1595.avif";
import s1 from "./img/most-ngu-900.webp";
import s2 from "./img/most-ngu-1595.webp";

const Vatromet = dynamic(() => import("./Vatromet").then((m) => m.Vatromet), { ssr: false });

export function Night({ alt, wide, small, fire }: { alt: string; wide: string; small: string; fire: boolean }) {
  return (
    <div className="hr-pic">
      <picture>
        <source media="(min-aspect-ratio: 3/4)" type="image/avif" srcSet={`${w1a.src} 1920w, ${w2a.src} 2880w`} sizes={wide} />
        <source media="(min-aspect-ratio: 3/4)" type="image/webp" srcSet={`${w1.src} 1920w, ${w2.src} 2880w`} sizes={wide} />
        <source type="image/avif" srcSet={`${s1a.src} 900w, ${s2a.src} 1595w`} sizes={small} />
        <img src={s1.src} srcSet={`${s1.src} 900w, ${s2.src} 1595w`} sizes={small} alt={alt} fetchPriority="high" decoding="async" draggable={false} />
      </picture>
      {fire && <Vatromet />}
    </div>
  );
}
