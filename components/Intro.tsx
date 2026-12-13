"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

// افتتاحية: اللوجو بيظهر، وخط أحمر بيتسحب كأنه فيلم حماية بيتركب، وبعدين الستارة بتترفع.
// بتظهر مرة واحدة بس في كل زيارة.
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      let seen = false;
      try {
        seen = sessionStorage.getItem("introSeen") === "1";
        sessionStorage.setItem("introSeen", "1");
      } catch {}

      const done = () => {
        el.style.display = "none";
        document.documentElement.classList.add("intro-done");
        window.dispatchEvent(new Event("intro:done"));
      };

      if (seen || prefersReducedMotion()) {
        done();
        return;
      }

      document.documentElement.style.overflow = "hidden";
      gsap
        .timeline({
          defaults: { ease: "expo.inOut" },
          onComplete: () => {
            document.documentElement.style.overflow = "";
            done();
          },
        })
        .from(".intro-logo", { autoAlpha: 0, scale: 0.8, filter: "blur(12px)", duration: 1, ease: "expo.out" })
        .fromTo(".intro-film", { scaleX: 0 }, { scaleX: 1, duration: 0.9 }, "-=0.35")
        .to(".intro-film", { scaleX: 0, transformOrigin: "left center", duration: 0.6 })
        .to(".intro-logo", { y: -30, autoAlpha: 0, duration: 0.5, ease: "power3.in" }, "<")
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 1 }, "-=0.15")
        .add(() => window.dispatchEvent(new Event("intro:reveal")), "-=0.7");
    },
    { scope: root }
  );

  return (
    <div className="intro" ref={root} aria-hidden="true">
      <div className="intro-inner">
        <Image className="intro-logo" src="/logo.png" alt="" width={802} height={269} priority />
        <span className="intro-film" />
      </div>
    </div>
  );
}
