"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 1 });
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ملحوظة مهمة: العربي لازم يتقسم "كلمات" مش "حروف" — تقسيم الحروف بيفصل الحروف عن بعض ويبوّظ الكتابة
export const SPLIT_WORDS = { type: "lines,words", mask: "lines", linesClass: "split-line" } as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
