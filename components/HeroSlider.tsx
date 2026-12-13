"use client";
import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides, waLink } from "@/lib/content";
import Icon from "@/components/Icon";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const DURATION = 7000; // مدة كل سلايد بالمللي ثانية

export default function HeroSlider() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const splits = useRef<SplitText[]>([]);
  const shown = useRef<number | null>(null);
  const dirRef = useRef(1);
  const touchX = useRef<number | null>(null);
  const count = heroSlides.length;

  const go = useCallback(
    (i: number, dir?: number) => {
      const n = ((i % count) + count) % count;
      if (n === active) return;
      dirRef.current = dir ?? (n > active ? 1 : -1);
      setActive(n);
    },
    [active, count]
  );
  const next = useCallback(() => go(active + 1, 1), [active, go]);
  const prev = useCallback(() => go(active - 1, -1), [active, go]);

  const { contextSafe } = useGSAP({ scope: root });

  // ---- الانتقال بين السلايدات ----
  const show = contextSafe((i: number) => {
    const el = root.current;
    if (!el) return;
    const slides = gsap.utils.toArray<HTMLElement>(".slide", el);
    const nextEl = slides[i];
    const from = shown.current;
    const prevEl = from === null ? null : slides[from];
    shown.current = i;
    const dir = dirRef.current;
    const q = (s: string) => nextEl.querySelectorAll(s);

    if (prefersReducedMotion()) {
      slides.forEach((s, k) => gsap.set(s, { autoAlpha: k === i ? 1 : 0 }));
      gsap.set(q(".slide-content, .slide-content > *"), { autoAlpha: 1 });
      return;
    }

    gsap.killTweensOf(slides);
    const tl = gsap.timeline();
    gsap.set(nextEl, { autoAlpha: 1, zIndex: 2 });
    gsap.set(nextEl.querySelector(".slide-content"), { autoAlpha: 1, x: 0 });

    if (prevEl) {
      gsap.set(prevEl, { zIndex: 1 });
      // السلايد الجديد بيتمسح فوق القديم — زي فيلم بيتركب
      tl.fromTo(
        nextEl,
        { clipPath: dir > 0 ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 0% 100%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "expo.inOut" },
        0
      )
        .to(prevEl.querySelector(".slide-content"), { x: dir > 0 ? 160 : -160, autoAlpha: 0, duration: 0.7, ease: "power3.in" }, 0)
        .to(prevEl.querySelector(".slide-media"), { xPercent: dir > 0 ? 12 : -12, duration: 1.25, ease: "expo.inOut" }, 0)
        .set(prevEl, { autoAlpha: 0, clearProps: "zIndex" })
        .set(prevEl.querySelector(".slide-media"), { xPercent: 0 });
    }

    tl.fromTo(nextEl.querySelector(".slide-media"), { scale: 1.35 }, { scale: 1.08, duration: 2.4, ease: "expo.out" }, 0)
      .to(nextEl.querySelector(".slide-media"), { scale: 1, duration: DURATION / 1000, ease: "none" }, ">")
      .fromTo(q(".slide-eyebrow"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8 }, prevEl ? 0.6 : 0.1)
      .fromTo(
        splits.current[i]?.words ?? q(".slide-title"),
        { yPercent: 120, rotate: -6, autoAlpha: 1 },
        { yPercent: 0, rotate: 0, duration: 1.25, ease: "expo.out", stagger: 0.08 },
        "<0.1"
      )
      .set(q(".slide-title"), { autoAlpha: 1 }, "<")
      .fromTo(q(".slide-text"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1 }, "<0.35")
      .fromTo(q(".slide-actions > *"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }, "<0.15");
  });

  // ---- أول تشغيل: نستنى الخطوط والافتتاحية ----
  useGSAP(
    () => {
      const el = root.current!;
      const slides = gsap.utils.toArray<HTMLElement>(".slide", el);
      gsap.set(slides.slice(1), { autoAlpha: 0 });

      let cancelled = false;
      const begin = () => {
        if (cancelled || shown.current !== null) return;
        show(0);
        setStarted(true);
      };

      (document.fonts?.ready ?? Promise.resolve()).then(() => {
        if (cancelled) return;
        splits.current = gsap.utils
          .toArray<HTMLElement>(".slide-title", el)
          .map((t) => SplitText.create(t, { type: "words", mask: "words" }));
        if (document.documentElement.classList.contains("intro-done")) begin();
      });
      window.addEventListener("intro:reveal", begin);
      window.addEventListener("intro:done", begin);

      // وإنت نازل: الكلام بيطلع لفوق والفيديو بيتحرك أبطأ (عمق)
      if (!prefersReducedMotion()) {
        gsap.to(".slide-content", {
          yPercent: -30,
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".slide-media img, .slide-fallback", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      }

      return () => {
        cancelled = true;
        window.removeEventListener("intro:reveal", begin);
        window.removeEventListener("intro:done", begin);
      };
    },
    { scope: root }
  );

  useEffect(() => {
    if (started && shown.current !== active) show(active);
  }, [active, started, show]);

  // التقليب التلقائي
  useEffect(() => {
    // بيقف بس لما التاب يبقى مستخبي، ويكمل لما ترجع
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (paused || !started) return;
    const t = setTimeout(next, DURATION);
    return () => clearTimeout(t);
  }, [active, paused, started, next]);

  // الأسهم في الكيبورد (الموقع RTL: السهم الشمال = اللي بعده)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest?.("input, textarea")) return;
      if (e.key === "ArrowLeft") next();
      if (e.key === "ArrowRight") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  return (
    <section
      ref={root}
      className={paused ? "slider is-paused" : "slider"}
      aria-roledescription="carousel"
      aria-label="أهم خدمات جونسون"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? next : prev)();
        touchX.current = null;
      }}
    >
      {heroSlides.map((s, i) => (
        <div
          key={s.title}
          className={`slide slide-${i % 4}${i === active ? " is-active" : ""}`}
          aria-hidden={i !== active}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} من ${count}`}
        >
          <div className="slide-media">
            <Image
              src={s.image}
              alt=""
              fill
              sizes="100vw"
              priority={i === 0}
              quality={82}
              className="slide-img"
            />
            <div className="slide-fallback" aria-hidden="true" style={{ zIndex: 0 }}>
              <span className="streak s1" />
              <span className="streak s2" />
              <span className="streak s3" />
              <span className="glow" />
            </div>
          </div>
          <div className="slide-shade" />

          <div className="container slide-content">
            <span className="slide-eyebrow">{s.eyebrow}</span>
            <h1 className="slide-title">
              {s.title}
              <br />
              <em>{s.highlight}</em>
            </h1>
            <p className="slide-text">{s.text}</p>
            <div className="slide-actions">
              <a href={waLink(s.whatsapp)} target="_blank" rel="noopener" className="btn btn-lg btn-icon">
                <Icon name="whatsapp" /> احجز ميعادك
              </a>
              <Link href={s.link} className="btn btn-ghost btn-lg">
                {s.linkLabel}
              </Link>
            </div>
          </div>
        </div>
      ))}

      <div className="slider-ui container">
        <div className="slider-tabs" role="tablist">
          {heroSlides.map((s, i) => (
            <button
              key={s.title}
              role="tab"
              aria-selected={i === active}
              className={i === active ? "tab is-active" : "tab"}
              onClick={() => go(i)}
            >
              <span className="tab-label">{s.tab}</span>
              <span className="tab-bar">
                {started && (
                  <span
                    key={i === active ? `on-${active}` : "off"}
                    className="tab-fill"
                    style={{ animationDuration: `${DURATION}ms` }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
        <div className="slider-arrows">
          <button onClick={prev} aria-label="السلايد اللي فات"><Icon name="chevronRight" /></button>
          <button onClick={next} aria-label="السلايد اللي جاي"><Icon name="chevronLeft" /></button>
        </div>
      </div>
    </section>
  );
}
