import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://medstech.in"),
  title: "MedsTech | Doctor Portfolios & Clinic Management Software",
  description:
    "Professional doctor portfolio websites and intuitive clinic management software. MedsTech helps you build a considered digital presence and simplify everyday practice workflows.",
  keywords: [
    "Healthcare Software Development Company",
    "Doctor Website Development",
    "Clinical Management System Development",
    "Hospital Management Software",
    "Custom Hospital Management System",
    "Medical Website Development",
    "Doctor Portfolio Website",
    "Healthcare Mobile App Development",
    "Medical Software Solutions",
    "Healthcare AI & ML Development",
  ],
  authors: [{ name: "MedsTech Healthcare Solutions" }],
  openGraph: {
    title: "MedsTech | Your Technology Partner in Modern Healthcare",
    description:
      "Thoughtfully designed doctor portfolios and clinic management software. Your healthcare practice, with a clearer digital presence and simpler everyday workflows.",
    url: "https://medstech.in",
    siteName: "MedsTech",
    images: [
      {
        url: "/images/logo.png",
        width: 800,
        height: 800,
        alt: "MedsTech Healthcare Technology",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MedsTech",
    url: "https://medstech.in",
    logo: "https://medstech.in/images/logo.png",
    description: "Doctor portfolio websites and clinic management software for healthcare practices.",
  };

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-brand-red selection:text-white">
        {children}
      </body>
    </html>
  );
}
