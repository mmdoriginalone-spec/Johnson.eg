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
        <div className="container grid-3">
          <a className="card card-link" href={waLink()} target="_blank" rel="noopener">
            <div className="icon"><Icon name="whatsapp" /></div><h3>واتساب</h3><p>أسرع طريقة للحجز والاستفسار.</p>
          </a>
          <a className="card card-link" href={`tel:${contact.phone}`}>
            <div className="icon"><Icon name="phone" /></div><h3>تليفون</h3><p dir="ltr">{contact.phone}</p>
          </a>
          <a className="card card-link" href={`mailto:${contact.email}`}>
            <div className="icon"><Icon name="mail" /></div><h3>إيميل</h3><p>{contact.email}</p>
          </a>
        </div>
        <div className="container chips" style={{ marginTop: 24 }}>
          {social.map((s) => <a key={s.href} className="chip" href={s.href} target="_blank" rel="noopener"><Icon name={s.icon} /> {s.name}</a>)}
        </div>
      </section>
      <section className="section alt">
        <div className="container prose">
          <h2>أسئلة بتتسأل كتير</h2>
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
