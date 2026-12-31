import Link from "next/link";
import Image from "next/image";
import { COMPANY_INFO, SERVICES } from "@/lib/data";

const links = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Research", href: "/rd" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Clinic demo", href: "/demo" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="premium-footer">
      <div className="site-container">
        <div className="grid gap-6 py-7 sm:grid-cols-2 lg:grid-cols-[.8fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="brand-lockup" aria-label="MedsTech home">
              <Image src="/images/logo.png" alt="" width={34} height={34} />
              <span>Meds<span className="brand-accent">Tech</span></span>
            </Link>
            <div className="mt-2 flex flex-wrap gap-x-4">
              <Link href="/contact" className="text-link">Discuss your project</Link>
              <a href={`https://wa.me/${COMPANY_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-link">WhatsApp us</a>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="mb-2 text-sm font-semibold">Explore</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-brand-muted">
              {links.map((link) => (
                <li key={link.href}><Link href={link.href} className="hover:text-brand-red hover:underline">{link.label}</Link></li>
              ))}
            </ul>
          </nav>

          <details className="text-sm text-brand-muted">
            <summary className="cursor-pointer font-semibold text-brand-charcoal hover:underline">Service directory</summary>
            <ul className="mt-2 space-y-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link href={`/services/${service.slug}`} className="hover:text-brand-red hover:underline">{service.shortTitle}</Link>
                </li>
              ))}
            </ul>
          </details>

          <div className="space-y-1.5 text-sm leading-relaxed text-brand-muted">
            <h2 className="mb-2 font-semibold text-brand-charcoal">Contact details</h2>
            <a href={`mailto:${COMPANY_INFO.email}`} className="block break-words hover:text-brand-red hover:underline">{COMPANY_INFO.email}</a>
            <a href={`tel:${COMPANY_INFO.phone}`} className="block hover:text-brand-red hover:underline">{COMPANY_INFO.phone}</a>
            <p>{COMPANY_INFO.officeHours}</p>
            <p>{COMPANY_INFO.address}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MedsTech</span>
          <Link href="/admin" className="hover:text-brand-red hover:underline">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
