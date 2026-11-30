import type { Metadata, Viewport } from 'next';
import { Archivo, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import Providers from '@/components/Providers';
import Nav from '@/components/Nav';
import DemoBar from '@/components/DemoBar';
import Footer from '@/components/Footer';
import { media, site } from '@/lib/content';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });
const interTight = Inter_Tight({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} (MMA) | Architecture in Birmingham, Alabama`,
    template: `%s | ${site.short}, ${site.name}`,
  },
  description:
    'Mitchel Marshall Architect PLLC (MMA) is an architecture practice in Birmingham, Alabama, licensed in Alabama, Georgia and Mississippi. Architecture, 3D design, project management and strategic planning.',
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name} (MMA)`,
    description: 'A conscientious architecture practice in Birmingham, Alabama, licensed in AL, GA and MS.',
    images: [media.hero.src],
  },
};

export const viewport: Viewport = {
  themeColor: '#0e0d0c',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: `${site.name} (MMA)`,
  description: site.about,
  email: site.email,
  url: site.url,
  areaServed: site.licenses,
  address: { '@type': 'PostalAddress', addressLocality: 'Birmingham', addressRegion: 'AL', addressCountry: 'US' },
  founder: {
    '@type': 'Person',
    name: 'Mitchel Marshall',
    jobTitle: 'Owner, Architect',
    honorificSuffix: 'AIA, NCARB',
    alumniOf: 'Mississippi State University',
  },
  sameAs: Object.values(site.socials),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${interTight.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="skip">Skip to content</a>
        <Providers>
          <DemoBar />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
