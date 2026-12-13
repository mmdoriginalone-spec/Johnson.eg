import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import { services, waLink } from "@/lib/content";

export const metadata: Metadata = { title: "خدماتنا" };

export default function Services() {
  return (
    <>
      <PageHero title="خدماتنا" sub="حماية، عزل، ولمعة — كله بمنتجات جونسون الأصلية." />
      <section className="section">
        <div className="container services-list" data-stagger>
          {services.map((s) => (
            <article key={s.slug} id={s.slug} className="service-row">
              <div className="service-icon"><Icon name={s.icon} /></div>
              <div>
                <h2>{s.title}</h2>
                <p>{s.short}</p>
                <ul className="checklist">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <a href={waLink(`أهلاً، عايز أستفسر عن ${s.title}`)} target="_blank" rel="noopener" className="btn btn-sm btn-icon">
                  <Icon name="whatsapp" /> استفسر عن الخدمة
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
