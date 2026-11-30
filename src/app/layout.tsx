import type { Metadata } from 'next';
import './globals.css';
import { ClientLayout } from './client-layout';

export const metadata: Metadata = {
  metadataBase: new URL('https://alamsyah-five.vercel.app'),
  title: {
    default: 'Ahmad Surya Alam Syah | Quality Assurance & Front-End Web Developer',
    template: '%s | Ahmad Surya Alam Syah',
  },
  description:
    'Interactive personal portfolio of Ahmad Surya Alam Syah. Quality Assurance & Front-End Web Developer Intern at PT XLSmart Telecom Sejahtera Tbk. Universitas Brawijaya graduate (Cum Laude, GPA 3.90). Experienced in Katalon, Playwright, Postman, Next.js, React, Laravel, and IT Infrastructure.',
  keywords: [
    'Ahmad Surya Alam Syah',
    'Alam Syah',
    'Quality Assurance',
    'Front-End Web Developer',
    'Web Developer',
    'Katalon',
    'Playwright',
    'Postman',
    'PT XLSmart Telecom Sejahtera Tbk',
    'Smartfren',
    'Universitas Brawijaya',
    'D3 Teknologi Informasi',
    'Next.js',
    'React',
    'Laravel',
    'Tailwind CSS',
    'Portfolio',
  ],
  authors: [{ name: 'Ahmad Surya Alam Syah', url: 'https://alamsyah-five.vercel.app' }],
  creator: 'Ahmad Surya Alam Syah',
  publisher: 'Ahmad Surya Alam Syah',
  alternates: {
    canonical: 'https://alamsyah-five.vercel.app',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://alamsyah-five.vercel.app',
    siteName: 'Ahmad Surya Alam Syah Portfolio',
    title: 'Ahmad Surya Alam Syah | Quality Assurance & Front-End Web Developer',
    description:
      'Interactive 3D portfolio of Ahmad Surya Alam Syah. Quality Assurance & Front-End Developer Intern at PT XLSmart Telecom Sejahtera Tbk & Universitas Brawijaya Cum Laude graduate (GPA 3.90).',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmad Surya Alam Syah | Quality Assurance & Front-End Web Developer',
    description:
      'Interactive 3D portfolio of Ahmad Surya Alam Syah. Quality Assurance & Front-End Developer Intern at PT XLSmart Telecom Sejahtera Tbk & Universitas Brawijaya Cum Laude graduate.',
    creator: '@alamsyah',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#FAF9F6" />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
