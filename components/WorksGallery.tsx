"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import { works } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/gsap";

type Work = (typeof works)[number];

// فيديو بيشتغل بس وهو ظاهر في الشاشة — عشان الموقع يفضل خفيف
function AutoVideo({ w }: { w: Work }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={w.video} poster={w.poster} muted loop playsInline preload="none" />;
}

function WorkCard({ w, i, onOpen }: { w: Work; i: number; onOpen: (i: number) => void }) {
  return (
    <button className="work-card" onClick={() => onOpen(i)} aria-label={`شغّل فيديو: ${w.title}`}>
      <AutoVideo w={w} />
      <span className="work-shade" />
      <span className="work-play">
        <Icon name="play" />
      </span>
      <span className="work-info">
        <span className="work-tag">{w.tag}</span>
        <span className="work-title">{w.title}</span>
      </span>
    </button>
  );
}

export default function WorksGallery({ variant = "rail" }: { variant?: "rail" | "grid" }) {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  // على الكمبيوتر: القسم بيثبت والفيديوهات بتتحرك بالعرض مع السكرول
  useGSAP(
    () => {
      if (variant !== "rail") return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)", () => {
        const track = root.current!.querySelector<HTMLElement>(".works-track")!;
        const distance = () => track.scrollWidth - track.clientWidth;
        gsap.to(track, {
          x: () => distance(), // الموقع RTL: الكروت الزيادة على الشمال، فبنحرك لليمين
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.from(".work-card", {
          yPercent: 30,
          autoAlpha: 0,
          stagger: 0.12,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        });
      });
    },
    { scope: root }
  );

  // Esc بيقفل الفيديو المفتوح
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section ref={root} className={`works works--${variant}`} id="works" aria-labelledby="works-title">
      <div className="container works-head">
        <div>
          <h2 id="works-title" data-split>
            من شغلنا
          </h2>
          <p data-fade>عربيات حقيقية، تركيب حقيقي. دوس على أي فيديو عشان تشوفه كامل.</p>
        </div>
        {variant === "rail" && (
          <Link href="/works" className="btn btn-ghost-dark" data-fade>
            كل الأعمال
          </Link>
        )}
      </div>

      <div className={variant === "rail" ? "works-track" : "container works-grid"} data-stagger={variant === "grid" ? "" : undefined}>
        {works.map((w, i) => (
          <WorkCard key={w.video} w={w} i={i} onOpen={setOpen} />
        ))}
      </div>

      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={works[open].title} onClick={() => setOpen(null)}>
          <video src={works[open].video} poster={works[open].poster} controls autoPlay muted playsInline onClick={(e) => e.stopPropagation()} />
          <button className="lightbox-close" onClick={() => setOpen(null)} aria-label="اقفل">
            <Icon name="close" />
          </button>
        </div>
      )}
    </section>
  );
}
