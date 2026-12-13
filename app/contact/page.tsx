import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import { contact, faqs, social, waLink } from "@/lib/content";

export const metadata: Metadata = { title: "كلمنا" };

export default function Contact() {
  return (
    <>
      <PageHero title="كلمنا" sub="عندك سؤال أو عايز تحجز؟ إحنا موجودين." />
      <section className="section">
        <div className="container grid-3" data-stagger>
          <a className="card card-link" href={waLink()} target="_blank" rel="noopener">
            <div className="icon"><Icon name="whatsapp" /></div><h3>واتساب</h3><p>أسرع طريقة للحجز والاستفسار.</p>
          </a>
          <a className="card card-link" href={`tel:${contact.phoneTel}`}>
            <div className="icon"><Icon name="phone" /></div><h3>تليفون</h3><p dir="ltr">{contact.phone}</p>
          </a>
          <a className="card card-link" href={contact.mapLink} target="_blank" rel="noopener">
            <div className="icon"><Icon name="mapPin" /></div><h3>الموقع</h3><p>{contact.address} — افتح على الخريطة</p>
          </a>
        </div>
        <div className="container chips" data-stagger style={{ marginTop: 24 }}>
          {social.map((s) => <a key={s.href} className="chip" href={s.href} target="_blank" rel="noopener"><Icon name={s.icon} /> {s.name}</a>)}
        </div>
      </section>
      <section className="section alt">
        <div className="container prose">
          <h2 data-split>أسئلة بتتسأل كتير</h2>
          {faqs.map((f) => (
            <details key={f.q} className="faq">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
