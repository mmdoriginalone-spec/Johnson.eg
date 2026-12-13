import { waLink } from "@/lib/content";
import Icon from "@/components/Icon";

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2 data-split>عربيتك تستاهل حماية أصلية</h2>
          <p data-fade>احجز ميعادك في فرع جونسون واستمتع بضمان لحد 10 سنين.</p>
        </div>
        <a href={waLink()} target="_blank" rel="noopener" className="btn btn-light btn-icon"><Icon name="whatsapp" /> احجز على الواتساب</a>
      </div>
    </section>
  );
}
