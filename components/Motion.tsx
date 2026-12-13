"use client";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, SPLIT_WORDS, useGSAP } from "@/lib/gsap";

/*
  محرّك الحركة لكل الموقع — حط الـ attribute على أي عنصر:
    data-split            عنوان بيطلع كلمة كلمة من ورا قناع
    data-fade             عنصر بيطلع من تحت
    data-stagger          كل الأولاد بيطلعوا ورا بعض
    data-parallax="0.15"  بيتحرك أبطأ من السكرول (عمق)
    data-scale            بيكبر من صغير لحجمه
    data-draw             خط بيترسم من اليمين للشمال
  العناصر جوه السلايدر (.slider) ليها حركتها الخاصة ومش بتتأثر بده.
*/
export default function Motion() {
  const path = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const outsideSlider = (el: Element) => !el.closest(".slider");
      const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel).filter(outsideSlider);

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(all("[data-split],[data-fade],[data-scale],[data-stagger] > *"), { autoAlpha: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // عناوين بتطلع كلمة كلمة
        all("[data-split]").forEach((el) => {
          gsap.set(el, { autoAlpha: 1 });
          SplitText.create(el, {
            ...SPLIT_WORDS,
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.words, {
                yPercent: 115,
                rotate: -4,
                duration: 1.1,
                ease: "expo.out",
                stagger: 0.06,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              }),
          });
        });

        all("[data-fade]").forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 50 },
            { autoAlpha: 1, y: 0, duration: 1.1, scrollTrigger: { trigger: el, start: "top 90%", once: true } }
          );
        });

        all("[data-stagger]").forEach((group) => {
          gsap.fromTo(
            group.children,
            { autoAlpha: 0, y: 60 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              stagger: 0.12,
              ease: "power4.out",
              scrollTrigger: { trigger: group, start: "top 85%", once: true },
            }
          );
        });

        all("[data-scale]").forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, scale: 0.85 },
            { autoAlpha: 1, scale: 1, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }
          );
        });

        all("[data-draw]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0, transformOrigin: "right center" },
            { scaleX: 1, duration: 1.4, ease: "power2.inOut", scrollTrigger: { trigger: el, start: "top 85%", once: true } }
          );
        });

        all("[data-parallax]").forEach((el) => {
          const speed = parseFloat(el.dataset.parallax || "0.15");
          gsap.fromTo(
            el,
            { yPercent: speed * 100 },
            {
              yPercent: -speed * 100,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });

        // الهيدر بيستخبى وإنت نازل ويظهر وإنت طالع
        const header = document.querySelector<HTMLElement>(".header");
        if (header) {
          const show = gsap.quickTo(header, "yPercent", { duration: 0.45, ease: "power3.out" });
          ScrollTrigger.create({
            start: 120,
            end: "max",
            onUpdate: (self) => show(self.direction === 1 && !document.querySelector(".nav.open") ? -100 : 0),
            onLeaveBack: () => show(0),
          });
        }
      });

      // زراير مغناطيسية — بس للأجهزة اللي فيها ماوس
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const btns = gsap.utils.toArray<HTMLElement>(".btn, .slider-arrows button, .socials a, .fab");
        const cleanups = btns.map((b) => {
          const xTo = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3.out" });
          const yTo = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = b.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };
          b.addEventListener("pointermove", move);
          b.addEventListener("pointerleave", leave);
          return () => {
            b.removeEventListener("pointermove", move);
            b.removeEventListener("pointerleave", leave);
          };
        });
        return () => cleanups.forEach((c) => c());
      });

      // بعد ما الصور والخطوط تحمّل، احسب أماكن السكرول تاني
      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener("load", refresh);
      return () => window.removeEventListener("load", refresh);
    },
    { dependencies: [path], revertOnUpdate: true }
  );

  return null;
}
