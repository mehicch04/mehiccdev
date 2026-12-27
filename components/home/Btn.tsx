type Props = { href: string; children: string; tone?: "white" | "navy" | "line"; onClick?: () => void };

export function Btn({ href, children, tone, onClick }: Props) {
  const ext = href.startsWith("http");
  return (
    <a href={href} onClick={onClick} className={tone ? `hm-btn go ${tone}` : "hm-btn go"} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <span>
        {children}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13.5 5.5 20 12l-6.5 6.5" /></svg>
      </span>
    </a>
  );
}
