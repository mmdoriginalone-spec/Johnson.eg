import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import HeroSlider from "@/components/HeroSlider";
import ProtectionStudio from "@/components/ProtectionStudio";
import PromiseBand from "@/components/PromiseBand";
import WorksGallery from "@/components/WorksGallery";
import CountUp from "@/components/CountUp";
import Icon, { type IconName } from "@/components/Icon";
import { services, stats, whyUs } from "@/lib/content";

const steps: { title: string; text: string; icon: IconName }[] = [
  { icon: "calendar", title: "احجز ميعادك", text: "كلمنا على الواتساب أو التليفون ونحددلك الميعاد اللي يناسبك." },
  { icon: "eye", title: "شوف المنتج بعينك", text: "قبل التركيب بتتأكد بنفسك إن المنتج أصلي ومعتمد." },
  { icon: "wrench", title: "تركيب على إيد محترفين", text: "فنيين معتمدين من جونسون بيركّبوا بأحدث التقنيات وبدقة عالية." },
  { icon: "whatsapp", title: "ضمانك على الواتساب", text: "بيوصلك رقم سيريال وتفعيل الضمان الإلكتروني لحد 10 سنين." },
];

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="stats" id="after-hero">
        <div className="container stats-grid" data-stagger>
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <strong>
                <CountUp value={s.value} />
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <PromiseBand />

      <ProtectionStudio />

      <WorksGallery />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 data-split>خدماتنا</h2>
            <p data-fade>كل اللي عربيتك محتاجاه عشان تفضل جديدة، من بره ومن جوه.</p>
          </div>
          <div className="service-lines" data-stagger>
            {services.map((s) => (
              <Link key={s.slug} href={`/services#${s.slug}`} className="service-line">
                <span className="sl-icon">
                  <Icon name={s.icon} />
                </span>
                <span className="sl-title">{s.title}</span>
                <span className="sl-text">{s.short}</span>
                <span className="sl-go" aria-hidden="true">
                  <Icon name="chevronLeft" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container why">
          <h2 data-split>ليه جونسون؟</h2>
          <div className="why-grid" data-stagger>
            {whyUs.map((w) => (
              <div key={w.title} className="why-item">
                <Icon name={w.icon} className="why-icon" />
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 data-split>4 خطوات وعربيتك محمية</h2>
          </div>
          <div className="steps-wrap">
          <span className="steps-line" data-draw aria-hidden="true" />
          <ol className="steps" data-stagger>
            {steps.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step-num">
                  <Icon name={s.icon} />
                  <b>{i + 1}</b>
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      <section className="section warranty">
        <div className="container split">
          <div>
            <h2 data-split>منتج أصلي وضمان معتمد</h2>
            <p data-fade>
              تقدر تشوف المنتج بنفسك وتتأكد إنه أصلي قبل ما نركّبه. وبعد التركيب هيوصلك على
              الواتساب كل التفاصيل وتفعيل الضمان برقم سيريال خاص بعربيتك، وتقدر ترجعله في أي وقت.
            </p>
            <Link href="/packages" className="btn" data-fade>شوف الباقات</Link>
          </div>
          <div className="warranty-badge" data-scale>
            <strong data-parallax="0.12">10</strong>
            <span>سنين ضمان</span>
            <ul className="checklist">
              <li>ضمان إلكتروني برقم سيريال</li>
              <li>فنيين معتمدين من جونسون</li>
              <li>معايير جودة ISO العالمية</li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
