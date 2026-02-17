
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import CtaSection from '@/components/shared/cta-section';
import { ArrowRight, CheckCircle, Bot, Zap, ShieldAlert, Workflow } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const solutions = [
  {
    id: 'ai-agents',
    title: 'Custom AI Agentic Services',
    description: 'We move beyond standard AI chatbots to build goal-oriented agents. These agents are designed with specialized "memory," "tools," and "reasoning" to execute complex business workflows autonomously.',
    icon: <Bot className="h-12 w-12 text-primary" />,
    capabilities: [
      'Autonomous decision-making loops',
      'Multi-agent collaborative systems',
      'Integration with internal APIs and SaaS tools',
      'Context-aware memory management',
    ],
    features: [
      'Agents that "act" instead of just "answering"',
      'Proprietary data stays within your perimeter',
      'Scalable infrastructure for high-volume tasks',
    ],
    cta: 'Get an AI Agent Demo',
    ctaLink: '/contact',
    image: PlaceHolderImages.find((img) => img.id === 'ai-assistant'),
  },
  {
    id: 'intelligent-automation',
    title: 'Intelligent Process Automation',
    description: "Manual, repetitive tasks are the biggest silent cost in business. We design agent-driven automations that learn from your edge cases and handle them without human intervention.",
    icon: <Workflow className="h-12 w-12 text-primary" />,
    services: [
      'Workflow mapping and bottleneck identification',
      'End-to-end autonomous pipeline development',
      'Agentic feedback loops for continuous improvement',
      'Real-time operational dashboards',
    ],
    techStack: ['Python', 'LangGraph', 'Node.js', 'PostgreSQL', 'Cloud Functions'],
    cta: 'Discuss Your Automation Strategy',
    ctaLink: '/contact',
    image: PlaceHolderImages.find((img) => img.id === 'ai-automation'),
  },
  {
    id: 'secure-ai',
    title: 'Secure & Private AI Ecosystems',
    description: "Deploying AI doesn't mean sacrificing privacy. We build secure boundaries around your agentic services, ensuring full compliance and data sovereignty.",
    icon: <ShieldAlert className="h-12 w-12 text-primary" />,
    services: [
      'Private LLM deployment strategies',
      'Sensitive data masking and redacting',
      'Identity-based access for AI agents',
      'GDPR/HIPAA-compliant AI architectures',
    ],
    cta: 'Request a Security Assessment',
    ctaLink: '/contact',
    image: PlaceHolderImages.find((img) => img.id === 'cybersecurity'),
  },
];

export default function SolutionsPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-24 lg:px-8">
        <div className="mb-20 text-center animate-in fade-in slide-in-from-top-5 duration-700">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">The Power of Agency</Badge>
          <h1 className="font-headline text-5xl font-extrabold tracking-tight sm:text-7xl mb-6">
            Our Solutions
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-muted-foreground leading-relaxed">
            We don't build generic tools. We build custom-tuned AI agents that integrate directly into your operations to solve specific, high-value problems.
          </p>
        </div>

        <div className="space-y-32">
          {solutions.map((solution, index) => (
            <div key={solution.title} id={solution.id} className="group grid scroll-mt-24 grid-cols-1 items-center gap-16 md:grid-cols-2 lg:gap-24 animate-in fade-in-up duration-700" style={{ animationDelay: `${index * 150}ms`}}>
              <div className={`${index % 2 === 1 ? 'md:order-last' : ''} space-y-8`}>
                <div className="rounded-2xl bg-primary/5 p-4 w-fit border border-primary/10 transition-transform group-hover:scale-110">
                  {solution.icon}
                </div>
                <div>
                  <h2 className="font-headline text-4xl font-bold mb-4">{solution.title}</h2>
                  <p className="text-xl text-muted-foreground leading-relaxed">{solution.description}</p>
                </div>
                
                <div className="space-y-4">
                  {(solution.capabilities || solution.services)?.map(item => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle className="mt-1.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-lg text-foreground/90">{item}</span>
                    </div>
                  ))}
                </div>

                {solution.techStack && (
                  <div className="pt-4 border-t border-white/5">
                    <h4 className="font-semibold text-sm uppercase tracking-widest text-muted-foreground mb-4">Optimized Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {solution.techStack.map(tech => (
                        <Badge key={tech} variant="secondary" className="bg-secondary/50">{tech}</Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                <Button asChild size="lg" className="h-14 px-8 text-lg font-bold shadow-lg transition-all hover:scale-105">
                  <Link href={solution.ctaLink}>
                    {solution.cta}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>

              <div className="relative h-[500px] w-full overflow-hidden rounded-[2.5rem] shadow-2xl border border-white/10 group-hover:border-primary/30 transition-colors duration-500">
                {solution.image && (
                  <Image
                    src={solution.image.imageUrl}
                    alt={solution.image.description}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    data-ai-hint={solution.image.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <CtaSection />
    </div>
  );
}
