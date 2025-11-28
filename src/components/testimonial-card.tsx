import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

export type Testimonial = {
  name: string;
  title: string;
  quote: string;
  image: string;
};

export function TestimonialCard({ name, title, quote, image }: Testimonial) {
  return (
    <div className="neon-glow-border group">
      <Card className="h-full glass-card border-none transition-all duration-300 group-hover:-translate-y-2">
        <CardContent className="pt-6">
          <p className="mb-6 text-lg font-light text-foreground/80">"{quote}"</p>
          <div className="flex items-center gap-4">
            <Image
              src={image}
              alt={`Avatar of ${name}`}
              width={48}
              height={48}
              className="rounded-full border-2 border-primary/50"
              data-ai-hint="person face"
            />
            <div>
              <p className="font-semibold text-lg">{name}</p>
              <p className="text-sm text-primary">{title}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
