import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bot, Car, ToyBrick } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TtsTool } from '@/components/tts-tool';
import { siteConfig } from '@/lib/constants';
import { BenefitCard, Benefit } from '@/components/benefit-card';
import { TestimonialCard, Testimonial } from '@/components/testimonial-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const testimonials = siteConfig.testimonials;
  const benefits: Benefit[] = [
    {
      icon: <Car className="h-8 w-8" />,
      title: "Hyper-Speed Generation",
      description: "Our AI engine converts text to speech in milliseconds, not minutes.",
      image: "https://picsum.photos/seed/car/200/200",
      imageHint: "futuristic car"
    },
    {
      icon: <Bot className="h-8 w-8" />,
      title: "Pixar-Quality AI Voices",
      description: "Access premium, natural-sounding voices that rival human speech.",
      image: "https://picsum.photos/seed/robot/200/200",
      imageHint: "friendly robot"
    },
    {
      icon: <ToyBrick className="h-8 w-8" />,
      title: "Free. For Everyone. Forever.",
      description: "Unlock all premium features without hidden fees. Supported by our community.",
      image: "https://picsum.photos/seed/brick/200/200",
      imageHint: "colorful block"
    }
  ];

  return (
    <div className="flex flex-col items-center overflow-x-hidden">
      {/* Hero Section */}
      <section className="w-full py-24 md:py-40 lg:py-56 text-center relative holographic-bg">
        <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:32px_32px]"></div>
        <div className="absolute inset-0 -z-9 w-full h-full bg-gradient-to-b from-transparent to-background"></div>

        <div className="container mx-auto px-4 md:px-6 z-10">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white via-gray-300 to-primary">
              Bring Your Words to Life in Seconds.
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
              Free, fast, natural-sounding AI voice generation. Play, download, create. The future of audio is here.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-6">
              <Button asChild size="lg" className="group holo-btn text-lg py-7 px-10 transition-transform duration-300 hover:scale-105">
                <Link href="/tool">
                  Convert Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* 3D Asset Placeholders */}
        <div className="absolute top-0 left-0 w-full h-full -z-1" style={{ perspective: '1000px' }}>
          <Image
            src="https://picsum.photos/seed/main-robot/800/800"
            alt="Large 3D robot mascot"
            width={350}
            height={350}
            className="absolute top-1/2 left-[10%] -translate-y-1/2 opacity-20 md:opacity-50 animate-float"
            data-ai-hint="futuristic robot"
            style={{ transform: 'rotateY(-20deg) rotateX(10deg)' }}
          />
           <Image
            src="https://picsum.photos/seed/lego-char/400/400"
            alt="Small 3D Lego-style character"
            width={150}
            height={150}
            className="absolute bottom-[20%] right-[15%] opacity-20 md:opacity-50 animate-float-delay"
            data-ai-hint="lego character"
            style={{ transform: 'rotateY(20deg) rotateX(-10deg)' }}
          />
        </div>
      </section>

      {/* TTS Tool Demo */}
      <section id="demo" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <TtsTool isDemo={true} />
        </div>
      </section>

      {/* Why Choose ClearVoiceAI? Section */}
      <section id="benefits" className="w-full py-12 md:py-24 lg:py-32 holographic-bg">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              Why ClearVoiceAI?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Built with futuristic tech to give you a creative edge.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <BenefitCard key={index} {...benefit} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
             <h2 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              Loved by Creators Worldwide
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Hear what our users have to say about ClearVoiceAI.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="w-full py-20 md:py-32 holographic-bg">
        <div className="container mx-auto px-4 md:px-6 text-center">
           <h2 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Ready to Create Amazing Audio?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
            Transform your text into stunning, natural-sounding speech in seconds.
          </p>
          <div className="mt-10">
             <Button asChild size="lg" className="group holo-btn text-lg py-7 px-10 transition-transform duration-300 hover:scale-105">
              <Link href="/tool">
                Start Creating For Free
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
