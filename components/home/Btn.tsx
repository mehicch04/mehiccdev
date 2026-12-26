type Props = { href: string; children: string; tone?: "white" | "navy" | "line"; onClick?: () => void };

export function Btn({ href, children, tone, onClick }: Props) {
  let n = 0;
  const ext = href.startsWith("http");
  return (
    <a href={href} onClick={onClick} className={tone ? `hm-btn ${tone}` : "hm-btn"} aria-label={children} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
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
