"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Doctor portfolios", href: "/services/doctor-website-development" },
  { label: "Clinic software", href: "/services/clinical-management-system" },
  { label: "Our approach", href: "/#approach" },
  { label: "About us", href: "/about" },
];

export default function Navbar({ onOpenConsultation }: { onOpenConsultation?: () => void }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);

  const consultation = (className: string) => onOpenConsultation ? (
    <button type="button" className={className} onClick={() => { setOpen(false); onOpenConsultation(); }}>Let’s talk</button>
  ) : <Link className={className} href="/contact" onClick={() => setOpen(false)}>Let’s talk</Link>;

  return (
    <>
      <header className="site-header">
        <div className="site-container header-inner">
          <Link href="/" className="brand-lockup" aria-label="MedsTech home">
            <Image src="/images/logo.png" alt="" width={42} height={42} priority />
            <span>Meds<span className="brand-accent">Tech</span><small>MADE FOR HEALTHCARE</small></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(link => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>)}
          </nav>
          <div className="header-actions">{consultation("premium-button button-dark")}<button ref={toggle} type="button" className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button></div>
        </div>
        <nav id="mobile-navigation" className="mobile-nav site-container" aria-label="Mobile navigation" hidden={!open}>
          {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>)}
          <Link href="/demo" onClick={() => setOpen(false)}>Explore the clinic demo</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </nav>
      </header>
      <div className="header-spacer" />
    </>
  );
}
