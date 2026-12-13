"use client";
import { useRef, useState } from "react";
import Icon from "@/components/Icon";
import { zones, waLink } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/gsap";

const BODY =
  "M80,300 L72,265 Q70,240 100,228 L350,198 Q380,190 400,170 L460,128 Q475,118 500,116 L640,114 Q670,115 690,130 L770,182 Q780,190 800,192 L885,198 Q920,203 926,225 L930,280 Q930,300 905,300 L845,300 A75,75 0 0 0 695,300 L305,300 A75,75 0 0 0 155,300 Z";

function Wheel({ cx, on }: { cx: number; on: boolean }) {
  const spokes = Array.from({ length: 10 }, (_, i) => (i * 36 * Math.PI) / 180);
  return (
    <g className={on ? "z z-on" : "z"}>
      <circle cx={cx} cy={300} r={60} className="tire" />
      <g className="wheel-spin" data-origin={`${cx} 300`}>
      <circle cx={cx} cy={300} r={42} className="rim" />
      {spokes.map((a, i) => (
        <line
          key={i}
          x1={cx + Math.cos(a) * 10}
          y1={300 + Math.sin(a) * 10}
          x2={cx + Math.cos(a) * 40}
          y2={300 + Math.sin(a) * 40}
          className="spoke"
        />
      ))}
      <circle cx={cx} cy={300} r={9} className="hub" />
      </g>
      {on && (
        <g className="beads">
          {[[-24, -20], [18, -28], [26, 10], [-12, 26], [-30, 6], [4, -8]].map(([dx, dy], i) => (
            <circle key={i} cx={cx + dx} cy={300 + dy} r={3.2} style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </g>
      )}
    </g>
  );
}

export default function ProtectionStudio() {
  const [active, setActive] = useState(zones[0].id);
  const [shade, setShade] = useState(55); // درجة التظليل 0..100
  const zone = zones.find((z) => z.id === active)!;
  const is = (id: string) => (active === id ? "z z-on" : "z");
  const glass = 0.12 + (shade / 100) * 0.8;
  const root = useRef<HTMLElement>(null);

  // الحركة: العربية بتدخل من اليمين والكاوتش بيلف، وبعدين النقط بتظهر واحدة ورا التانية
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desk: "(min-width: 961px) and (prefers-reduced-motion: no-preference)",
          mob: "(max-width: 960px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const desk = ctx.conditions?.desk;
          const tl = gsap.timeline({
            scrollTrigger: desk
              ? { trigger: root.current, start: "top top", end: "+=120%", pin: true, scrub: 0.8 }
              : { trigger: ".car-stage", start: "top 80%", once: true },
          });
          tl.from(".car", { xPercent: 75, duration: 1.2, ease: "power2.out" })
            .from(
              ".wheel-spin",
              {
                rotation: 600,
                svgOrigin: (_: number, el: Element) => (el as HTMLElement).dataset.origin ?? "0 0",
                duration: 1.2,
                ease: "power2.out",
              },
              0
            )
            .from(".car-shadow", { scaleX: 0.3, autoAlpha: 0, duration: 1.2, transformOrigin: "50% 50%" }, 0)
            .from(".spot", { scale: 0, autoAlpha: 0, stagger: 0.1, duration: 0.5, ease: "back.out(2.2)" }, ">-0.15")
            .from(".studio-panel", { x: -90, autoAlpha: 0, duration: 0.7, ease: "power3.out" }, "<")
            .from(".zone-chip", { y: 16, autoAlpha: 0, stagger: 0.04, duration: 0.4 }, "<0.2");
        }
      );
    },
    { scope: root }
  );

  return (
    <section className="studio" ref={root} aria-labelledby="studio-title">
      <div className="container">
        <div className="studio-head">
          <h2 id="studio-title" data-split>دوس على أي حتة في العربية</h2>
          <p>وشوف جونسون بتحميها إزاي.</p>
        </div>

        <div className="studio-grid">
          <div className="car-stage">
            <svg viewBox="0 0 1000 400" className="car" role="img" aria-label="رسمة عربية عليها الأجزاء اللي بنحميها">
              <defs>
                <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#3a414d" />
                  <stop offset=".55" stopColor="#1f242c" />
                  <stop offset="1" stopColor="#12151a" />
                </linearGradient>
                <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset=".5" stopColor="#fff" stopOpacity=".55" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <clipPath id="bodyClip">
                  <path d={BODY} />
                </clipPath>
                <radialGradient id="floor" cx=".5" cy=".5" r=".5">
                  <stop offset="0" stopColor="#000" stopOpacity=".55" />
                  <stop offset="1" stopColor="#000" stopOpacity="0" />
                </radialGradient>
              </defs>

              <ellipse cx="500" cy="362" rx="470" ry="22" fill="url(#floor)" className="car-shadow" />

              {/* جسم العربية */}
              <path d={BODY} fill="url(#paint)" className="body" />
              <path d="M90,262 Q300,236 560,232 Q760,230 925,246" className="crease" />

              {/* لمعة الفيلم بتعدي على الجسم */}
              <g clipPath="url(#bodyClip)">
                <rect x="-300" y="80" width="220" height="260" fill="url(#sheen)" className="sheen" />
              </g>

              {/* الكبوت والصدام */}
              <path d="M100,228 L350,198 Q362,196 372,190 L380,214 L96,252 Q88,240 100,228 Z" className={is("hood")} />

              {/* الإزاز */}
              <g className={is("windows")}>
                <path d="M412,186 L468,136 Q480,127 500,126 L560,126 L560,186 Z" className="glass" style={{ fillOpacity: glass }} />
                <path d="M572,186 L572,126 L636,125 Q660,126 676,140 L736,186 Z" className="glass" style={{ fillOpacity: glass }} />
                <path d="M420,180 L470,138" className="glare" />
                <path d="M585,180 L600,130" className="glare" />
              </g>

              {/* خطوط الأبواب */}
              <path d="M566,126 L566,296 M406,190 L404,296" className="seam" />
              {/* حواف الأبواب */}
              <path d="M738,188 L740,294" className={`${is("doors")} edge`} />
              <path d="M566,126 L566,296" className={`${is("doors")} edge`} />

              {/* المقابض */}
              <g className={is("handles")}>
                <rect x="500" y="208" width="46" height="10" rx="5" className="handle" />
                <rect x="672" y="208" width="46" height="10" rx="5" className="handle" />
              </g>

              {/* غطا البنزين */}
              <circle cx="818" cy="216" r="13" className={`${is("fuel")} fuel`} />

              {/* الفوانيس */}
              <path d="M84,238 L146,226 Q156,236 150,248 L88,254 Q80,248 84,238 Z" className={`${is("headlights")} lamp`} />
              <path d="M902,208 L926,218 L928,242 L898,238 Z" className="tail" />

              {/* المراية */}
              <path d="M408,182 L392,172 Q384,170 384,178 L388,190 L412,190 Z" className="mirror" />

              <Wheel cx={230} on={active === "rims"} />
              <Wheel cx={770} on={active === "rims"} />
            </svg>

            {zones.map((z) => (
              <button
                key={z.id}
                className={z.id === active ? "spot is-active" : "spot"}
                style={{ left: `${(z.x / 1000) * 100}%`, top: `${(z.y / 400) * 100}%` }}
                onClick={() => setActive(z.id)}
                aria-pressed={z.id === active}
                aria-label={z.title}
              >
                <span />
              </button>
            ))}
          </div>

          <div className="studio-panel" aria-live="polite">
            <div className="zone-list" role="group" aria-label="أجزاء العربية">
              {zones.map((z) => (
                <button
                  key={z.id}
                  className={z.id === active ? "zone-chip is-active" : "zone-chip"}
                  onClick={() => setActive(z.id)}
                  aria-pressed={z.id === active}
                >
                  {z.title}
                </button>
              ))}
            </div>

            <div className="zone-detail" key={zone.id}>
              <span className="zone-service">
                <Icon name={zone.icon} /> {zone.service}
              </span>
              <h3>{zone.title}</h3>
              <p>{zone.text}</p>

              {zone.tint && (
                <div className="tint">
                  <label htmlFor="shade">درجة التظليل</label>
                  <input
                    id="shade"
                    type="range"
                    min={0}
                    max={100}
                    value={shade}
                    onChange={(e) => setShade(Number(e.target.value))}
                  />
                  <div className="tint-scale">
                    <span>فاتح</span>
                    <span>غامق</span>
                  </div>
                  <div className="heat">
                    <Icon name="sun" />
                    <span>العزل الحراري</span>
                    <strong>لحد 86%</strong>
                  </div>
                </div>
              )}

              <a
                href={waLink(`أهلاً، عايز أحمي ${zone.title} في عربيتي`)}
                target="_blank"
                rel="noopener"
                className="btn btn-icon"
              >
                <Icon name="whatsapp" /> احمي {zone.title}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
