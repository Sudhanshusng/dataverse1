import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="w-full py-32 bg-background border-t border-white/5 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full hero-gradient pointer-events-none opacity-40"></div>
      <div className="container mx-auto text-center relative z-10 px-4">
        <h2 className="font-headline text-4xl font-bold md:text-6xl mb-6">Ready to activate your agents?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-xl text-muted-foreground mb-12">
          Don't let manual process debt slow you down. Let's design a custom agentic system that works for your business 24/7.
        </p>
        <Button asChild size="lg" className="h-16 px-12 text-xl font-bold shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all hover:scale-105">
          <Link href="/contact">
            Schedule a Free Strategy Call
            <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
