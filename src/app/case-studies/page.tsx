
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import CtaSection from '@/components/shared/cta-section';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Bot, Zap, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

const caseStudies = [
  {
    client: "Global Logistics Leader",
    title: "Autonomous Customs Clearance Agent",
    problem: "Shipments were delayed due to manual verification of cross-border documentation, leading to millions in storage fees.",
    solution: "We deployed a custom 'Clearance Agent' that autonomously reads shipping manifests, validates against trade laws, and submits filings directly to customs APIs.",
    impact: "Processing time reduced from 48 hours to 12 minutes. Zero storage fee penalties since deployment.",
    techStack: ["Agentic Loops", "OCR-Agency", "Regulatory Memory"],
    image: PlaceHolderImages.find((img) => img.id === 'logistics-agent'),
  },
  {
    client: "Tier-1 SaaS Enterprise",
    title: "Proactive Churn Mitigation Agent",
    problem: "Customer success teams were reactive, only reaching out when a customer had already decided to leave.",
    solution: "A multi-agent system that monitors usage patterns and autonomously triggers personalized retention playbooks, including sending automated check-ins and discounting.",
    impact: "18% reduction in annual churn rate. CS teams re-focused on high-touch strategic accounts.",
    techStack: ["Predictive Agency", "CRM Integration", "Personalization Engine"],
    image: PlaceHolderImages.find((img) => img.id === 'retention-agent'),
  },
  {
    client: "Manufacturing Group",
    title: "Autonomous Procurement Agent",
    problem: "Procuring raw materials across 20+ vendors was a full-time manual task prone to human error and missed price drops.",
    solution: "An agentic worker that monitors market prices, evaluates vendor reliability, and autonomously executes purchase orders within pre-set budget boundaries.",
    impact: "9% savings on raw material costs annually. 99% reduction in procurement manual hours.",
    techStack: ["Market Monitoring", "PO Agency", "Budget Logic"],
    image: PlaceHolderImages.find((img) => img.id === 'procurement-agent'),
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <div className="container mx-auto px-4 py-24 lg:px-8">
        <div className="mb-20 text-center animate-in fade-in slide-in-from-top-5 duration-700">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Real-World Agency</Badge>
          <h1 className="font-headline text-5xl font-extrabold tracking-tight sm:text-7xl mb-6">
            Agent Success Stories
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-xl text-muted-foreground leading-relaxed">
            See how our autonomous workers are transforming businesses by moving from passive insight to active execution.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-1">
          {caseStudies.map((study, index) => (
            <div key={study.title} className="animate-in fade-in-up duration-500" style={{ animationDelay: `${index * 150 + 200}ms`}}>
              <Card className="group overflow-hidden border-white/10 bg-card/50 backdrop-blur-sm transition-all duration-500 hover:border-primary/30">
                <div className={`grid grid-cols-1 md:grid-cols-2 items-center`}>
                  <div className={`relative h-[500px] w-full overflow-hidden ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                    {study.image && (
                      <Image
                        src={study.image.imageUrl}
                        alt={study.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                        data-ai-hint={study.image.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
                  </div>
                  <div className="p-10 lg:p-16 space-y-8">
                    <CardHeader className="p-0">
                      <div className="flex items-center gap-3 mb-4">
                        <Bot className="h-6 w-6 text-primary" />
                        <p className="text-sm font-bold uppercase tracking-widest text-primary">{study.client}</p>
                      </div>
                      <CardTitle className="font-headline text-3xl lg:text-4xl">{study.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6 p-0">
                      <div className="space-y-2">
                          <h4 className="font-bold flex items-center gap-2"><Target className="h-4 w-4 text-accent" /> The Problem</h4>
                          <p className="text-lg text-muted-foreground">{study.problem}</p>
                      </div>
                      <div className="space-y-2">
                          <h4 className="font-bold flex items-center gap-2"><Bot className="h-4 w-4 text-primary" /> The Agentic Solution</h4>
                          <p className="text-lg text-muted-foreground">{study.solution}</p>
                      </div>
                      <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
                          <h4 className="font-bold text-primary mb-1 italic">Business Impact</h4>
                          <p className="text-xl font-headline font-bold text-foreground">{study.impact}</p>
                      </div>
                    </CardContent>
                    <CardFooter className="flex flex-wrap gap-2 p-0">
                      {study.techStack.map(tag => (
                        <Badge key={tag} variant="secondary" className="bg-secondary/50">{tag}</Badge>
                      ))}
                    </CardFooter>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
      <CtaSection />
    </>
  );
}
