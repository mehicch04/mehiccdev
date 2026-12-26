"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/ui/LanguageProvider";
import { WHATSAPP } from "@/lib/contact";

const T = {
  bs: {
    h: "Pitanja prije poziva.",
    p: "Kliknite na pitanje ili nam napišite svoje. Poruka ide pravo na naš WhatsApp.",
    day: "Danas", hi: "Zdravo! Šta vas zanima?", when: "Javimo se u roku od 24 sata", ph: "Napišite pitanje", send: "Pošaljite na WhatsApp", typing: "piše", chat: "Razgovor s mehiccdev-om", start: "Pozdrav, zanima me ",
    items: [
      { s: "Pretplata", q: "Da li plaćam mjesečnu pretplatu?", a: "Ne. Aplikaciju plaćate jednom i ona je vaša. Održavanje je po želji: 100 KM mjesečno za 3 sata rada i prioritetnu podršku, ili 50 KM po satu, samo kad vam zatreba. Hosting plaćate direktno Vercelu, oko 40 KM mjesečno." },
      { s: "Izmjene", q: "Mogu li sam mijenjati tekst, slike i cijene?", a: "Da. Dobijete jednostavan panel i uputstvo, pa za uobičajene izmjene ne trebate programera." },
      { s: "Rok", q: "Koliko traje izrada?", a: "Zavisi od obima posla, od sedam dana za jednostavnu stranicu do osam sedmica za veću aplikaciju. Rok dobijete u ponudi nakon konsultacije." },
      { s: "Marketing", q: "Radite li i marketing?", a: "Da. Nedim vodi društvene mreže i reklame, a paketi kreću od 60 KM mjesečno, bez ugovorne obaveze. Uz svaku aplikaciju prvi mjesec marketinga je besplatan." },
      { s: "Lokacija", q: "Radite li samo za firme iz Mostara?", a: "Ne. Radimo za klijente iz cijele BiH i regiona, a sve se može dogovoriti online." },
    ],
  },
  en: {
    h: "Questions before the call.",
    p: "Click a question or write your own. The message goes straight to our WhatsApp.",
    day: "Today", hi: "Hi! What would you like to know?", when: "We reply within 24 hours", ph: "Write a question", send: "Send on WhatsApp", typing: "typing", chat: "Chat with mehiccdev", start: "Hi, I'm interested in ",
    items: [
      { s: "Subscription", q: "Do I pay a monthly subscription?", a: "No. You pay for the app once and it's yours. Maintenance is optional: €50 a month for 3 hours of work and priority support, or €25 an hour, only when you need it. Hosting is paid directly to Vercel, about €20 a month." },
      { s: "Changes", q: "Can I change text, photos and prices myself?", a: "Yes. You get a simple panel and a guide, so everyday changes don't need a developer." },
      { s: "Timeline", q: "How long does it take?", a: "It depends on the scope, from seven days for a simple page to eight weeks for a larger app. You get the deadline in the offer after the consultation." },
      { s: "Marketing", q: "Do you do marketing too?", a: "Yes. Nedim runs social media and ads, and packages start at €30 a month with no contract commitment. With every app, the first month of marketing is free." },
      { s: "Location", q: "Do you only work with companies from Mostar?", a: "No. We work with clients from all over Bosnia and Herzegovina and the region, and everything can be arranged online." },
    ],
  },
};

type Said = { i: number; at: string };
const clock = () => new Date().toLocaleTimeString("bs-BA", { hour: "2-digit", minute: "2-digit", hour12: false });
const Wa = () => <svg className="wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" /><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.13h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.21-8.24 8.21z" /></svg>;

export function Questions() {
  const { lang } = useLanguage();
  const d = T[lang === "en" ? "en" : "bs"];
  const [said, setSaid] = useState<Said[]>([{ i: 0, at: "" }, { i: 2, at: "" }]);
  const [wait, setWait] = useState(false);
  const [text, setText] = useState("");
  const [live, setLive] = useState(false);
  const chat = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const calm = useRef(true);

  const ask = (i: number) => {
    window.clearTimeout(timer.current);
    setLive(true);
    setSaid((s) => [...s.filter((x) => x.i !== i), { i, at: clock() }]);
    if (calm.current) { setWait(false); return; }
    setWait(true);
    timer.current = window.setTimeout(() => setWait(false), 1150);
  };

  useEffect(() => {
    const el = chat.current;
    if (!el) return;
    calm.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSaid([{ i: 0, at: clock() }, { i: 2, at: clock() }]);
    if (calm.current || el.getBoundingClientRect().top < window.innerHeight * 0.7) return;
    setSaid([]);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const say = (i: number, then?: () => void) => {
        setLive(true);
        setWait(true);
        setSaid((s) => [...s, { i, at: clock() }]);
        timer.current = window.setTimeout(() => { setWait(false); then?.(); }, 1300);
      };
      timer.current = window.setTimeout(() => say(0, () => { timer.current = window.setTimeout(() => say(2), 2900); }), 650);
    }, { threshold: 0.55 });
    io.observe(el);
    return () => { io.disconnect(); window.clearTimeout(timer.current); };
  }, []);

  useEffect(() => {
    const el = log.current;
    if (!el || !live) return;
    el.scrollTo({ top: el.scrollHeight, behavior: calm.current ? "auto" : "smooth" });
  }, [said, wait, live]);

  const last = said[said.length - 1]?.i;
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text.trim() || d.start)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="cesta-pitanja" className="strip qs" aria-labelledby="qs-h">
      <div className="wrap qs-in">
        <div className="qs-txt">
          <h2 id="qs-h" className="big">{d.h}</h2>
          <p>{d.p}</p>
        </div>

        <ul className="qs-list">
          {d.items.map((x, i) => (
            <li key={x.q}>
              <button type="button" onClick={() => ask(i)} data-on={i === last || undefined} data-was={said.some((s) => s.i === i) || undefined} aria-label={x.q}>
                <span>{x.q}</span><span>{x.s}</span>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10H17M11 4L17 10L11 16" /></svg>
              </button>
            </li>
          ))}
        </ul>

        <div className="qs-chat" ref={chat}>
          <div className="qs-top">
            <span className="qs-av"><Image src="/team/nedim.jpg" alt="" width={84} height={84} sizes="42px" /><Image src="/team/bakir.jpg" alt="" width={84} height={84} sizes="42px" /></span>
            <span><b>mehiccdev</b>{d.when}</span>
            <Wa />
          </div>
          <div className="qs-log" ref={log} role="log" aria-label={d.chat} tabIndex={0}>
            <div>
              <span className="qs-day">{d.day}</span>
              <p className="in">{d.hi}</p>
              {said.map((s, k) => {
                const busy = wait && k === said.length - 1;
                return (
                  <div key={s.i} className="qs-pair" data-new={live || undefined}>
                    <p className="out">{d.items[s.i].q}<small suppressHydrationWarning>{s.at}<svg viewBox="0 0 18 11" aria-hidden="true"><path d="M1 6.2L4.2 9.4L11.6 1.6M7.6 8.6L8.4 9.4L16.4 1.6" /></svg></small></p>
                    {busy
                      ? <p className="in dots" role="img" aria-label={d.typing}><i /><i /><i /></p>
                      : <p className="in">{d.items[s.i].a}<small suppressHydrationWarning>{s.at}</small></p>}
                  </div>
                );
              })}
            </div>
          </div>
          <form className="qs-send" onSubmit={send}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={d.ph} aria-label={d.ph} maxLength={400} enterKeyHint="send" />
            <button type="submit"><span>{d.send}</span><Wa /></button>
          </form>
        </div>

        <div hidden>{d.items.map((x) => <p key={x.q}>{x.q} {x.a}</p>)}</div>
      </div>
    </section>
  );
}
