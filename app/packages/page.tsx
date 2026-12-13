import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { packages, waLink } from "@/lib/content";

export const metadata: Metadata = { title: "الباقات" };

export default function Packages() {
  return (
    <>
      <PageHero title="باقاتنا" sub="اختار الباقة اللي تناسب عربيتك وميزانيتك — وكلها بضمان لحد 10 سنين." />
      <section className="section">
        <div className="container grid-3" data-stagger>
          {packages.map((p) => (
            <div key={p.name} className={p.featured ? "card pkg featured" : "card pkg"}>
              {p.tag && <span className="pkg-tag">{p.tag}</span>}
              <h3>{p.name}</h3>
              <ul className="checklist">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <a href={waLink(`أهلاً، عايز أعرف سعر ${p.name}`)} target="_blank" rel="noopener" className="btn">
                اسأل على السعر
              </a>
            </div>
          ))}
        </div>
        <p className="container note">* الأسعار بتختلف حسب نوع وحجم العربية — كلمنا على الواتساب وهنقولك السعر بالظبط.</p>
      </section>
      <CtaBand />
    </>
  );
}
