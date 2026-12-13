import {
  LuShieldCheck,
  LuSun,
  LuDroplets,
  LuSparkles,
  LuTarget,
  LuAward,
  LuHandshake,
  LuBadgeCheck,
  LuCpu,
  LuQrCode,
  LuNetwork,
  LuMapPin,
  LuPhone,
  LuMail,
  LuClock,
  LuMenu,
  LuX,
  LuChevronLeft,
  LuChevronRight,
  LuArrowLeft,
  LuCheck,
  LuCalendarCheck,
  LuEye,
  LuWrench,
  LuMessageCircle,
  LuPlay,
} from "react-icons/lu";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaTiktok, FaYoutube, FaXTwitter } from "react-icons/fa6";
import type { IconType } from "react-icons";

// كل أيقونات الموقع في مكان واحد — استخدمها كده: <Icon name="shield" />
const icons = {
  shield: LuShieldCheck,
  sun: LuSun,
  droplets: LuDroplets,
  sparkles: LuSparkles,
  target: LuTarget,
  award: LuAward,
  handshake: LuHandshake,
  badge: LuBadgeCheck,
  cpu: LuCpu,
  qr: LuQrCode,
  network: LuNetwork,
  mapPin: LuMapPin,
  phone: LuPhone,
  mail: LuMail,
  clock: LuClock,
  menu: LuMenu,
  close: LuX,
  chevronLeft: LuChevronLeft,
  chevronRight: LuChevronRight,
  arrowLeft: LuArrowLeft,
  check: LuCheck,
  calendar: LuCalendarCheck,
  eye: LuEye,
  wrench: LuWrench,
  chat: LuMessageCircle,
  play: LuPlay,
  whatsapp: FaWhatsapp,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  tiktok: FaTiktok,
  youtube: FaYoutube,
  x: FaXTwitter,
} satisfies Record<string, IconType>;

export type IconName = keyof typeof icons;

export default function Icon({ name, size = "1em", className }: { name: IconName; size?: number | string; className?: string }) {
  const C = icons[name];
  return <C size={size} className={className} aria-hidden="true" focusable="false" />;
}
