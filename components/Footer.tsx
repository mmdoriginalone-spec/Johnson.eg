import Link from "next/link";
import Image from "next/image";
import { contact, nav, social } from "@/lib/content";
import Icon from "@/components/Icon";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="logo"><Image src="/logo.png" alt="جونسون" width={802} height={269} /></div>
          <p>علامة متخصصة في حلول حماية وعناية العربيات. الوكيل المعتمد لأفلام الـ PPF والعازل الحراري الأصلي.</p>
        </div>
        <div>
          <h4>روابط سريعة</h4>
          <ul>{nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <h4>كلمنا</h4>
          <ul>
            <li><a href={`tel:${contact.phoneTel}`} dir="ltr"><Icon name="phone" /> {contact.phone}</a></li>
            <li><a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener"><Icon name="whatsapp" /> واتساب</a></li>
            {contact.email && <li><a href={`mailto:${contact.email}`}><Icon name="mail" /> {contact.email}</a></li>}
            <li><a href={contact.mapLink} target="_blank" rel="noopener"><Icon name="mapPin" /> {contact.address} — افتح على الخريطة</a></li>
          </ul>
        </div>
        <div>
          <h4>تابعنا</h4>
          <div className="socials">{social.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noopener" aria-label={s.name} title={s.name}><Icon name={s.icon} /></a>)}</div>
        </div>
      </div>
      <div className="copy">© {new Date().getFullYear()} جونسون — كل الحقوق محفوظة</div>
    </footer>
  );
}
