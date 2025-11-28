import { type Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Rocket, Zap } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about the mission, vision, and team behind ${siteConfig.name}. Discover why we're passionate about providing free, high-quality AI voice technology to everyone.`,
};

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 md:py-24 md:px-6">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          About ClearVoiceAI
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
          We believe in the power of voice and are on a mission to make high-quality audio accessible to everyone, everywhere.
        </p>
      </header>

      <section className="grid md:grid-cols-2 gap-12 items-center mb-24">
        <div>
          <h2 className="text-3xl font-bold mb-4 flex items-center">
            <Rocket className="mr-3 text-primary" /> Our Mission
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Our mission is to democratize access to state-of-the-art voice technology. We aim to empower content creators, developers, educators, and businesses by providing a powerful, intuitive, and completely free text-to-speech tool. We're breaking down the barriers of expensive and complicated software, one voice at a time.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4 flex items-center">
            <Zap className="mr-3 text-primary" /> Our Vision
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We envision a world where creating natural, human-like audio is as simple as writing text. Our goal is to be at the forefront of the AI voice revolution, continuously innovating and expanding our platform to offer more languages, emotions, and customization options, shaping a future where digital voices are indistinguishable from our own.
          </p>
        </div>
      </section>

      <section className="mb-24">
        <div className="glowing-border">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl text-center">
                Why is ClearVoiceAI Free?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center max-w-3xl mx-auto text-muted-foreground text-lg leading-relaxed">
                Transparency is a core value for us. ClearVoiceAI is a passion project funded by community support and non-intrusive advertising. By keeping the tool free, we can gather valuable feedback to improve our technology, while monetization through Google AdSense and donations via 'Buy Me a Coffee' helps cover our operational costs. This model allows us to innovate and serve the community without paywalls.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Future Roadmap
        </h2>
        <div className="max-w-3xl mx-auto">
          <ul className="space-y-6">
            <li className="flex items-start">
              <Check className="flex-shrink-0 w-6 h-6 text-primary mt-1 mr-4" />
              <div>
                <h3 className="font-semibold text-xl">AI Voice Cloning</h3>
                <p className="text-muted-foreground">An intelligent tool to create a digital clone of your voice from a short audio sample. Perfect for personalizing your brand's audio content.</p>
              </div>
            </li>
            <li className="flex items-start">
              <Check className="flex-shrink-0 w-6 h-6 text-primary mt-1 mr-4" />
              <div>
                <h3 className="font-semibold text-xl">Emotional Tones & Styles</h3>
                <p className="text-muted-foreground">Go beyond neutral delivery. We're developing AI models that can generate speech in various emotional tones like happy, sad, or excited.</p>
              </div>
            </li>
            <li className="flex items-start">
              <Check className="flex-shrink-0 w-6 h-6 text-primary mt-1 mr-4" />
              <div>
                <h3 className="font-semibold text-xl">API for Developers</h3>
                <p className="text-muted-foreground">A simple and affordable API for developers to integrate ClearVoiceAI's technology into their own applications and services.</p>
              </div>
            </li>
             <li className="flex items-start">
              <Check className="flex-shrink-0 w-6 h-6 text-primary mt-1 mr-4" />
              <div>
                <h3 className="font-semibold text-xl">Expanded Language & Dialect Support</h3>
                <p className="text-muted-foreground">We are constantly training new models to support a wider range of global languages and regional dialects with high fidelity.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
