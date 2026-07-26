import type { Metadata } from 'next';
import './globals.css';
import { ClientLayout } from './client-layout';

export const metadata: Metadata = {
  title: 'Ahmad Surya Alam Syah | Software Engineer Portfolio',
  description:
    'Fresh graduate Software Engineer with expertise in full-stack web development, IT infrastructure, and AI-powered solutions. Portfolio showcasing projects and skills.',
  keywords: [
    'Ahmad Surya Alam Syah',
    'Software Engineer',
    'Full Stack Developer',
    'Portfolio',
    'Web Development',
    'Laravel',
    'React',
    'Next.js',
    'IT Support',
  ],
  authors: [{ name: 'Ahmad Surya Alam Syah' }],
  openGraph: {
    title: 'Ahmad Surya Alam Syah | Software Engineer',
    description:
      'Fresh graduate Software Engineer — building scalable web applications and AI-powered solutions.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmad Surya Alam Syah | Software Engineer',
    description:
      'Fresh graduate Software Engineer — building scalable web applications and AI-powered solutions.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#FFF9F2" />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
