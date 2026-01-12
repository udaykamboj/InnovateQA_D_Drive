import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface PageHeaderProps {
  badge?: string;
  title?: string;
  description?: string;
  showCTA?: boolean;
  ctaText?: string;
  ctaHref?: string;
  ctaSecondaryText?: string;
  ctaSecondaryHref?: string;
  children?: React.ReactNode;
}

export function PageHeader({
  badge = "New Feature",
  title = "Advanced Analytics Dashboard",
  description = "Get comprehensive insights into your business performance with real-time data visualization, custom reports, and intelligent recommendations powered by AI.",
  showCTA = true,
  ctaText = "Get Started",
  ctaHref = "#",
  ctaSecondaryText = "Learn More",
  ctaSecondaryHref = "#",
  children
}: PageHeaderProps) {
  return (
    <section className="pt-32 pb-16 bg-primary/5">
      <div className="container mx-auto max-w-container px-8">
        <div className="max-w-4xl">
          {badge && (
            <Badge variant="secondary" className="mb-4 bg-primary/20 text-primary border-primary/30">
              {badge}
            </Badge>
          )}
          
          <h1 className="text-4xl font-bold mb-4 md:text-5xl lg:text-6xl">
            {title}
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
            {description}
          </p>
          
          {showCTA && (
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" asChild>
                <a href={ctaHref}>
                  {ctaText}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={ctaSecondaryHref}>
                  {ctaSecondaryText}
                </a>
              </Button>
            </div>
          )}
          
          {children}
        </div>
      </div>
    </section>
  );
}
