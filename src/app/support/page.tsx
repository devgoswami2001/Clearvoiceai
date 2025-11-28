import { type Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Coffee, Heart, Zap } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Support Us',
  description: `If you love ${siteConfig.name}, consider supporting its development. Your contribution helps us keep the tool free and accessible to everyone.`,
};

export default function SupportPage() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 md:py-24 md:px-6">
      <header className="text-center mb-16">
        <div className="mb-4 inline-block rounded-full bg-primary/10 p-4 text-primary">
            <Coffee className="w-10 h-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Support ClearVoiceAI
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          Your support keeps our servers running and fuels the development of new, exciting features.
        </p>
      </header>

      <div className="glowing-border mb-16">
        <Card className="glass-card border-none text-center">
            <CardHeader>
                <CardTitle className="text-2xl md:text-3xl">Help Us Keep the Voices Free</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="max-w-2xl mx-auto text-muted-foreground text-lg leading-relaxed mb-6">
                    ClearVoiceAI is a passion project dedicated to providing high-quality text-to-speech technology to everyone, for free. We rely on community support and non-intrusive ads to cover our costs. If you find our tool useful, please consider buying us a coffee. Every contribution, no matter how small, makes a huge difference!
                </p>
                <Button asChild size="lg" className="group">
                    {/* Replace with your actual Buy Me a Coffee link */}
                    <Link href="https://www.buymeacoffee.com/your-username" target="_blank" rel="noopener noreferrer">
                        <Coffee className="mr-2 h-5 w-5" />
                        Buy Me a Coffee
                    </Link>
                </Button>
            </CardContent>
        </Card>
      </div>

      <section>
        <h2 className="text-3xl font-bold text-center mb-12">
          What Your Support Enables
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 text-primary mt-1">
                    <Zap className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="font-semibold text-xl">Faster, More Powerful Servers</h3>
                    <p className="text-muted-foreground">Your donations help us maintain and upgrade our infrastructure, ensuring fast and reliable voice generation for all users.</p>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 text-primary mt-1">
                    <Heart className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="font-semibold text-xl">Continued Innovation</h3>
                    <p className="text-muted-foreground">Support allows us to invest time in developing new features like voice cloning, more emotional tones, and an expanded library of voices.</p>
                </div>
            </div>
        </div>
      </section>

      <div className="text-center mt-20">
        <p className="text-2xl font-semibold">Thank you for being part of our journey!</p>
      </div>
    </div>
  );
}
