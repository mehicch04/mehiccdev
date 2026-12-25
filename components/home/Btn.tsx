type Props = { href: string; children: string; tone?: "white" | "navy" };

export function Btn({ href, children, tone }: Props) {
  let n = 0;
  return (
    <a href={href} className={tone ? `hm-btn ${tone}` : "hm-btn"} aria-label={children}>
      <span className="hm-roll" aria-hidden="true">
        {children.split(" ").map((w, i) => (
          <span key={i}>
            {w.split("").map((c, j) => <b key={j} data-c={c} style={{ "--i": n++ } as React.CSSProperties}>{c}</b>)}
          </span>
        ))}
      </span>
    </a>
  );
}
