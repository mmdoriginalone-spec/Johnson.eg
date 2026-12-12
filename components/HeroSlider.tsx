"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides, waLink } from "@/lib/content";
import Icon from "@/components/Icon";

const DURATION = 7000; // مدة كل سلايد بالمللي ثانية

export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [broken, setBroken] = useState<Record<number, boolean>>({});
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const touchX = useRef<number | null>(null);
  const count = heroSlides.length;

  const go = useCallback((i: number) => setActive(((i % count) + count) % count), [count]);
  const next = useCallback(() => go(active + 1), [active, go]);
  const prev = useCallback(() => go(active - 1), [active, go]);

  // تشغيل فيديو السلايد الحالي بس، والباقي يقف ويرجع للأول
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [active]);

  // التقليب التلقائي
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(next, DURATION);
    return () => clearTimeout(t);
  }, [active, paused, next]);

  // الأسهم في الكيبورد (الموقع RTL: السهم الشمال = اللي بعده)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") next();
      if (e.key === "ArrowRight") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  return (
    <section
      className={paused ? "slider is-paused" : "slider"}
      aria-roledescription="carousel"
      aria-label="أهم خدمات جونسون"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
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
            {!broken[i] && (
              <video
                ref={(el) => {
                  videos.current[i] = el;
                }}
                src={s.video}
                poster={s.poster || undefined}
                muted
                loop
                playsInline
                preload={i === 0 ? "auto" : "metadata"}
                autoPlay={i === 0}
                onError={() => setBroken((b) => ({ ...b, [i]: true }))}
              />
            )}
            <div className="slide-fallback" aria-hidden="true">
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
                <span
                  key={i === active ? `on-${active}` : "off"}
                  className="tab-fill"
                  style={{ animationDuration: `${DURATION}ms` }}
                />
              </span>
            </button>
          ))}
        </div>
        <div className="slider-arrows">
          <button onClick={prev} aria-label="السلايد اللي فات"><Icon name="chevronRight" /></button>
          <button onClick={next} aria-label="السلايد اللي جاي"><Icon name="chevronLeft" /></button>
        </div>
      </div>

      <a href="#after-hero" className="scroll-hint" aria-label="انزل لتحت">
        <span />
      </a>
    </section>
  );
}
