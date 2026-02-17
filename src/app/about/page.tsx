import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CtaSection from '@/components/shared/cta-section';
import { CheckCircle, Zap, Shield, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const coreValues = [
    {
        icon: <Zap className="h-6 w-6 text-primary" />,
        title: 'Action Over Insight',
        description: 'We believe AI should act, not just summarize. We focus on building agents that drive real outcomes.',
    },
    {
        icon: <Users className="h-6 w-6 text-primary" />,
        title: 'Agent-Human Partnership',
        description: 'We design systems that augment human talent, removing the burden of repetitive logic and busywork.',
    },
    {
        icon: <Shield className="h-6 w-6 text-primary" />,
        title: 'Sovereign Security',
        description: 'Your business intelligence is your most valuable asset. We ensure it stays private and under your control.',
    },
    {
        icon: <CheckCircle className="h-6 w-6 text-primary" />,
        title: 'Pragmatic Innovation',
        description: 'We ignore the hype cycles to build production-ready solutions that provide immediate business value.',
    }
]

export default function AboutPage() {
  const founderImage = PlaceHolderImages.find((img) => img.id === 'about-founder');

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-24 lg:px-8">
        <div className="mb-20 text-center animate-in fade-in slide-in-from-top-5 duration-700">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Our Mission</Badge>
          <h1 className="font-headline text-5xl font-extrabold tracking-tight sm:text-7xl mb-6">
            The Dataverse Story
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-xl text-muted-foreground leading-relaxed">
            We are a collective of AI specialists and security experts focused on the next frontier of business efficiency: Intelligent Agency.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-3 items-center">
          <div className="lg:col-span-2 space-y-8 animate-in fade-in-up duration-700">
            <h2 className="text-3xl font-bold font-headline">Why We Started</h2>
            <div className="space-y-6 text-xl text-muted-foreground leading-relaxed">
              <p>
                As a team of builders, we saw a recurring pattern: companies were collecting massive amounts of data and deploying "chatbots" that didn't actually do anything. The "chat tax"—the time spent prompting and managing mediocre AI—was becoming the new manual process.
              </p>
              <p>
                We founded Dataverse to move past chat and into **Agency**. Our approach is collective; we combine our deep background in cybersecurity, data engineering, and generative AI to build agents that are autonomous, secure, and goal-oriented.
              </p>
              <p>
                We don't just bridge data gaps. We bridge the gap between human intention and autonomous execution.
              </p>
            </div>
          </div>
          <div className="relative flex flex-col items-center animate-in fade-in-up duration-700 delay-200">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full"></div>
            {founderImage && (
              <Image
                src={founderImage.imageUrl}
                alt={founderImage.description}
                width={400}
                height={400}
                className="rounded-3xl object-cover shadow-2xl relative z-10 border border-white/10 grayscale hover:grayscale-0 transition-all duration-700"
                data-ai-hint={founderImage.imageHint}
              />
            )}
            <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-primary">The Dataverse Team</p>
          </div>
        </div>
        
        <div className="mt-32">
            <div className="text-center mb-16">
                <h2 className="font-headline text-4xl font-bold">Our Core Philosophy</h2>
                <p className="mx-auto mt-4 max-w-2xl text-xl text-muted-foreground">The principles that separate agents from simple scripts.</p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                {coreValues.map((value, i) => (
                    <div key={value.title} className="animate-in fade-in-up duration-700" style={{ animationDelay: `${i * 100 + 300}ms`}}>
                        <Card className="h-full border-white/5 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
                            <CardHeader>
                                <div className="mb-4 rounded-xl bg-primary/10 p-3 w-fit">{value.icon}</div>
                                <CardTitle className="font-headline text-2xl">{value.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-lg leading-relaxed">{value.description}</p>
                            </CardContent>
                        </Card>
                    </div>
                ))}
            </div>
        </div>
      </div>
      <CtaSection />
    </div>
  );
}
