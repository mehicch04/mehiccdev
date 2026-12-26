import { useEffect, useState } from "react";

export function useFloat(min: number, over: string) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let id = 0;
    const read = () => {
      id = 0;
      const line = window.innerHeight - 90;
      const busy = Array.from(document.querySelectorAll(over)).some((e) => {
        const r = e.getBoundingClientRect();
        return r.top < line + 60 && r.bottom > line - 60;
      });
      setShow(window.scrollY > min && !busy);
    };
    const on = () => { if (!id) id = requestAnimationFrame(read); };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      if (id) cancelAnimationFrame(id);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [min, over]);
  return show;
}
