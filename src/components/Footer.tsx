import Link from "next/link";
import Image from "next/image";
import { COMPANY_INFO } from "@/lib/data";

const links = [
  { label: "Research", href: "/rd" },
  { label: "Clinic demo", href: "/demo" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="premium-footer">
      <div className="site-container">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 py-7">
          <Link href="/" className="brand-lockup" aria-label="MedsTech home">
            <Image src="/images/logo.png" alt="" width={34} height={34} />
            <span>Meds<span className="brand-accent">Tech</span></span>
          </Link>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-brand-muted">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-brand-red hover:underline">{link.label}</Link>
            ))}
          </nav>
          <a href={`mailto:${COMPANY_INFO.email}`} className="text-sm text-brand-muted hover:text-brand-red hover:underline">
            {COMPANY_INFO.email}
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MedsTech</span>
          <Link href="/admin" className="hover:text-brand-red hover:underline">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
