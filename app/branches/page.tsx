import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import { contact, waLink } from "@/lib/content";

export const metadata: Metadata = { title: "فروعنا" };

const ksaCities = ["جدة", "مكة", "الطايف", "الرياض", "الدمام", "الخبر", "المدينة", "خميس مشيط", "جازان", "الأحساء", "البدائع", "ينبع", "نجران", "تبوك"];

export default function Branches() {
  return (
    <>
      <PageHero title="فروعنا" sub="أكتر من 35 فرع معتمد — وفرعنا الجديد مستنيك." />
      <section className="section">
        <div className="container split">
          <div className="card branch-card">
            <span className="badge"><Icon name="sparkles" /> فرع جديد</span>
            <h2>فرعنا الجديد</h2>
            <ul className="info-list">
              <li><Icon name="mapPin" /><b>العنوان:</b> {contact.address}</li>
              <li><Icon name="phone" /><b>التليفون:</b> <a href={`tel:${contact.phone}`}>{contact.phone}</a></li>
              <li><Icon name="clock" /><b>المواعيد:</b> {contact.hours}</li>
            </ul>
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-icon"><Icon name="whatsapp" /> احجز في الفرع</a>
          </div>
          {contact.mapEmbed ? (
            <iframe className="map" src={contact.mapEmbed} loading="lazy" title="خريطة الفرع" />
          ) : (
            <div className="map map-placeholder"><Icon name="mapPin" size={40} /><span>الخريطة هتظهر هنا</span></div>
          )}
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <h2>فروعنا في السعودية</h2>
            <p>شبكة فروع معتمدة في أكتر من 14 مدينة.</p>
          </div>
          <div className="chips">{ksaCities.map((c) => <span key={c} className="chip"><Icon name="mapPin" /> {c}</span>)}</div>
        </div>
      </section>
    </>
  );
}
