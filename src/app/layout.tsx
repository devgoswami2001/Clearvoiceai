import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: {
    default: 'ClearVoiceAI — Free Text to Speech',
    template: '%s | ClearVoiceAI',
  },
  description: 'Turn your text into natural, human-like speech instantly and for free with ClearVoiceAI, the most advanced Text-to-Speech tool.',
  keywords: ['Text to Speech', 'TTS', 'AI Voice', 'Free TTS', 'ClearVoiceAI', 'Voice Generator'],
  openGraph: {
    title: 'ClearVoiceAI — Free Text to Speech',
    description: 'The future of voice is here. Convert text to ultra-realistic speech with our free AI-powered tool.',
    url: 'https://clearvoiceai.com', // Replace with actual URL
    siteName: 'ClearVoiceAI',
    images: [
      {
        url: '/og-image.png', // Replace with actual OG image path
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ClearVoiceAI — Free Text to Speech',
    description: 'Turn your text into natural, human-like speech instantly and for free with ClearVoiceAI.',
    // creator: '@yourtwitterhandle', // Replace with actual Twitter handle
    images: ['/og-image.png'], // Replace with actual OG image path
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
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn('min-h-screen bg-background font-sans antialiased', inter.variable)}>
        <div className="relative flex min-h-dvh flex-col bg-background">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
