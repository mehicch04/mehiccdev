import a1 from "./img/vece-1500.avif";
import a2 from "./img/vece-2600.avif";
import w1 from "./img/vece-1500.webp";
import w2 from "./img/vece-2600.webp";

const sizes = "(max-width: 699px) 100vw, 100vw";

export function Closing() {
  return (
    <picture className="fin" aria-hidden="true">
      <source type="image/avif" srcSet={`${a1.src} 1500w, ${a2.src} 2600w`} sizes={sizes} />
      <img src={w1.src} srcSet={`${w1.src} 1500w, ${w2.src} 2600w`} sizes={sizes} width={w2.width} height={w2.height} alt="" loading="lazy" decoding="async" />
    </picture>
  );
}
