"use client";
import { useRef } from "react";
import { promises } from "@/lib/content";
import Icon from "@/components/Icon";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

// شريط الوعود: بيتحرك لوحده، وبيسرع مع سرعة السكرول، وبيعكس اتجاهه لما تطلع لفوق
export default function PromiseBand() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const loop = gsap.to(".band-track", { xPercent: 50, duration: 40, ease: "none", repeat: -1 });
        let dir = 1;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            dir = self.direction;
            const boost = gsap.utils.clamp(1, 7, Math.abs(self.getVelocity()) / 220);
            gsap.to(loop, { timeScale: dir * boost, duration: 0.25, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25, ease: "power2.out" });
          },
        });
        // ميل خفيف مع سرعة السكرول
        const skew = gsap.quickTo(".band-row", "skewX", { duration: 0.6, ease: "power3.out" });
        const st2 = ScrollTrigger.create({
          onUpdate: (self) => skew(gsap.utils.clamp(-8, 8, self.getVelocity() / -300)),
        });
        return () => {
          st.kill();
          st2.kill();
        };
      });
    },
    { scope: root }
  );

  const row = promises.map((p) => (
    <span key={p} className="band-item">
      {p}
      <Icon name="shield" className="band-mark" />
    </span>
  ));
  return (
    <div className="band" ref={root} aria-label={promises.join("، ")}>
      <div className="band-track" aria-hidden="true">
        <div className="band-row">{row}</div>
        <div className="band-row">{row}</div>
      </div>
    </div>
  );
}
