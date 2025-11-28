"use client";

import React, { useRef, type ReactElement } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useMousePosition } from '@/hooks/use-mouse-position';

export type Benefit = {
  icon: ReactElement;
  title: string;
  description: string;
  image: string;
  imageHint: string;
};

export function BenefitCard({ icon, title, description, image, imageHint }: Benefit) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { x, y, isInside } = useMousePosition(cardRef);

  const rotateX = isInside ? (y / 2) * -1 : 0;
  const rotateY = isInside ? (x / 2) : 0;
  
  const cardStyle = {
    '--rotate-x': `${rotateX}deg`,
    '--rotate-y': `${rotateY}deg`,
  } as React.CSSProperties;

  return (
    <div ref={cardRef} className="neon-glow-border group w-full" style={cardStyle}>
      <Card className="h-full glass-card border-none perspective-card">
        <CardHeader className="flex flex-col items-center text-center gap-4">
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            <Image 
              src={image} 
              alt={imageHint} 
              width={96} 
              height={96} 
              className="rounded-full object-cover z-10 transform group-hover:scale-110 transition-transform duration-300"
              data-ai-hint={imageHint}
            />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">{title}</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </div>
  );
}
