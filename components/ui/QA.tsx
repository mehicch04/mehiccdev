import { Head } from "@/components/ui/kit";

export function QA({ h, sub, items, children }: { h: string; sub?: string; items: readonly { q: string; a: string }[]; children?: React.ReactNode }) {
  return (
    <div className="qa">
      <div>
        <Head h={h} sub={sub} />
        {children}
      </div>
      <div className="qa-l">
        {items.map((x) => (
          <details key={x.q}>
            <summary>{x.q}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 10H18" /><path d="M10 2V18" /></svg></summary>
            <p>{x.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
