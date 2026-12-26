import type { Room } from "./rooms";

export function Pic({ room, alt, sizes, c, now }: { room: Room; alt: string; sizes: string; c?: string; now?: boolean }) {
  const [s, b, f] = room.w;
  const first = now ? ({ fetchpriority: "high" } as Record<string, string>) : {};
  return (
    <picture className={c}>
      {room.m && <source media="(max-width: 699px)" type="image/avif" srcSet={room.m[0].src} width={room.m[0].width} height={room.m[0].height} />}
      {room.m && <source media="(max-width: 699px)" srcSet={room.m[1].src} width={room.m[1].width} height={room.m[1].height} />}
      <source type="image/avif" srcSet={`${s.src} ${s.width}w, ${b.src} ${b.width}w`} sizes={sizes} />
      <img src={f.src} width={f.width} height={f.height} alt={alt} loading={now ? "eager" : "lazy"} decoding="async" draggable={false} {...first} />
    </picture>
  );
}
