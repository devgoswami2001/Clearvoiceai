import { type Metadata } from 'next';
import { TtsTool } from '@/components/tts-tool';
import { siteConfig } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Text-to-Speech Tool',
  description: `The core of ${siteConfig.name}. A full-screen, clean, and distraction-free interface to convert your text into natural-sounding speech instantly.`,
};

export default function ToolPage() {
  return (
    <div className="container mx-auto max-w-7xl py-12 px-4 md:py-24 md:px-6">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          ClearVoiceAI Studio
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          Your complete, distraction-free workspace for creating high-quality audio.
        </p>
      </header>
      <TtsTool />
    </div>
  );
}
