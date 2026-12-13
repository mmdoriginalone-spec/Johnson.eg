import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import { whyUs } from "@/lib/content";

export const metadata: Metadata = { title: "مين إحنا" };

export default function About() {
  return (
    <>
      <PageHero title="مين إحنا" sub="جونسون — علامة متخصصة في حلول حماية وعناية العربيات." />
      <section className="section">
        <div className="container prose">
          <h2 data-split>ليه جونسون؟</h2>
          <p>
            عندنا أكتر من 20 سنة خبرة في مجال حماية والعناية بالعربيات. بدأنا في السعودية وبقى عندنا
            أكتر من 35 فرع معتمد هناك، ودلوقتي جايين لك بنفس الجودة ونفس الضمان.
          </p>
          <p>
            بنستخدم منتجات جونسون الأصلية المعتمدة بس، وبتتركب في مراكز معتمدة على إيد فنيين مدربين.
            وبنقدم ضمان لحد 10 سنين على منتجات الحماية والعزل حسب المنتج والخدمة، ومعاه ضمان إلكتروني
            لأفلام الـ PPF.
          </p>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head"><h2 data-split>ليه تختار جونسون المعتمد؟</h2></div>
          <div className="grid-4" data-stagger>
            {whyUs.map((w) => (
              <div key={w.title} className="card"><div className="icon"><Icon name={w.icon} /></div><h3>{w.title}</h3><p>{w.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-3" data-stagger>
          <div className="card">
            <div className="icon"><Icon name="target" /></div>
            <h3>رؤيتنا</h3>
            <p>إننا نبقى الاختيار الأول في حماية والعناية بالعربيات — في كل مكان بنوصله.</p>
          </div>
          <div className="card">
            <div className="icon"><Icon name="award" /></div>
            <h3>الجودة</h3>
            <p>بنلتزم بمعايير الجودة العالمية ISO في كل خطوة من أول المنتج لحد التركيب.</p>
          </div>
          <div className="card">
            <div className="icon"><Icon name="handshake" /></div>
            <h3>وعدنا ليك</h3>
            <p>حماية حقيقية بمنتجات جونسون الأصلية المسجلة رسمياً. ثقتكم هي نجاحنا الحقيقي.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
