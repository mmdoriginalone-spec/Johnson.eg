"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, waLink } from "@/lib/content";
import Icon from "@/components/Icon";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="جونسون" width={802} height={269} priority />
        </Link>
        <nav className={open ? "nav open" : "nav"}>
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={path === n.href ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </Link>
          ))}
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-sm btn-icon">
            <Icon name="whatsapp" /> احجز دلوقتي
          </a>
        </nav>
        <button className="burger" aria-label="القائمة" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
