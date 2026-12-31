import Link from "next/link";
import Image from "next/image";
import { COMPANY_INFO } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="premium-footer">
      <div className="site-container">
        <div className="footer-layout">
          <div>
            <Link href="/" className="brand-lockup" aria-label="MedsTech home">
              <Image src="/images/logo.png" alt="" width={42} height={42} />
              <span>Meds<span className="brand-accent">Tech</span><small>MADE FOR HEALTHCARE</small></span>
            </Link>
            <p>Thoughtful technology.<br />For the people who care.</p>
          </div>
          <div>
            <h3>For your practice</h3>
            <Link href="/services/doctor-website-development">Doctor portfolios</Link>
            <Link href="/services/clinical-management-system">Clinic management</Link>
            <Link href="/services">All services</Link>
            <Link href="/products">Products</Link>
            <Link href="/demo">Explore the demo</Link>
          </div>
          <div>
            <h3>Get to know us</h3>
            <Link href="/about">About MedsTech</Link>
            <Link href="/#approach">Our approach</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/rd">Research</Link>
            <Link href="/contact">Contact us</Link>
          </div>
          <div>
            <h3>Let’s connect</h3>
            <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
            <p>Have a practice in mind?<br />We’d love to hear about it.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MedsTech. All rights reserved.</span>
          <span>Doctor portfolios &amp; clinic management software</span>
          <Link href="/admin" className="hover:underline">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
