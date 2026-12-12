import { waLink } from "@/lib/content";
import Icon from "@/components/Icon";

export default function WhatsAppFab() {
  return (
    <a href={waLink()} target="_blank" rel="noopener" className="fab" aria-label="كلمنا واتساب">
      <Icon name="whatsapp" size={30} />
    </a>
  );
}
