
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ArrowRight, 
  Bot, 
  Workflow, 
  ShieldCheck, 
  Quote, 
  Terminal, 
  MousePointer2,
  Cpu,
  Zap,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

const businessQuotes = [
  {
    text: "Most AI 'solutions' are just expensive search bars. Agents are digital coworkers who actually do the work.",
    author: "CEO, Dataverse Labs"
  },
  {
    text: "Linear automation is brittle. Agentic systems handle uncertainty, edge cases, and change without breaking.",
    author: "Head of AI Transformation"
  },
  {
    text: "We don't need more data dashboards. We need agents that see the data and click 'Approve' for us.",
    author: "Fortune 500 Ops Lead"
  }
];

const processSteps = [
  {
    step: '01',
    title: 'Cognitive Mapping',
    description: 'We map your human decision logic into an LLM-based reasoning framework.',
    icon: <Terminal className="h-6 w-6 text-primary" />
  },
  {
    step: '02',
    title: 'Tool Integration',
    description: 'We connect the agent to your internal APIs, CRM, and Databases.',
    icon: <Zap className="h-6 w-6 text-accent" />
  },
  {
    step: '03',
    title: 'Autonomous Loop',
    description: 'The agent begins executing missions, learning from every interaction.',
    icon: <Bot className="h-6 w-6 text-purple-400" />
  },
  {
    step: '04',
    title: 'Secure Scale',
    description: 'Deploy within your private perimeter with 24/7 human-in-the-loop oversight.',
    icon: <ShieldCheck className="h-6 w-6 text-green-400" />
  }
];

export default function Home() {
  return (
    <div className="flex flex-col items-center bg-grid">
      {/* Hero Section */}
      <section className="hero-gradient relative flex min-h-[90vh] w-full flex-col items-center justify-center overflow-hidden px-4 py-20 text-center lg:px-8">
        <div className="absolute inset-0 z-0 bg-background/40 backdrop-blur-[1px]"></div>
        
        <div className="relative z-10 flex max-w-5xl flex-col items-center gap-10">
          <Badge variant="outline" className="animate-in fade-in slide-in-from-bottom-4 duration-1000 border-primary/50 bg-primary/10 px-5 py-2 text-sm font-bold tracking-widest text-primary uppercase">
            🚀 The Agentic Era has arrived
          </Badge>
          
          <h1 className="font-headline text-6xl font-extrabold tracking-tight sm:text-8xl lg:text-9xl animate-in fade-in zoom-in-95 duration-1000">
            Automate <br />
            <span className="bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent italic">Anything.</span>
          </h1>
          
          <p className="max-w-3xl text-xl text-muted-foreground md:text-3xl animate-in fade-in slide-in-from-top-8 duration-1000 delay-300">
            Stop building chatbots. Build **Custom AI Agents** that integrate with your tools and execute end-to-end business missions autonomously.
          </p>
          
          <div className="flex flex-col gap-6 sm:flex-row animate-in fade-in slide-in-from-top-8 duration-1000 delay-500">
            <Button asChild size="lg" className="h-20 px-12 text-2xl font-bold shadow-[0_0_40px_rgba(168,85,247,0.5)] transition-all hover:scale-105 active:scale-95">
              <Link href="/contact">Deploy Your First Agent <ArrowRight className="ml-2" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-20 border-white/10 bg-white/5 px-12 text-2xl font-bold backdrop-blur-md transition-all hover:bg-white/10">
              <Link href="/solutions">View Agent Specs</Link>
            </Button>
          </div>
        </div>
        
        <div className="absolute top-1/4 left-10 opacity-10 animate-float hidden lg:block">
          <Terminal className="h-24 w-24 text-primary" />
        </div>
        <div className="absolute bottom-1/4 right-10 opacity-10 animate-float delay-1000 hidden lg:block">
          <Cpu className="h-24 w-24 text-accent" />
        </div>
      </section>

      {/* Quote Section */}
      <section className="w-full py-24 bg-card/20 border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {businessQuotes.map((quote, i) => (
              <div key={i} className="flex flex-col gap-8 animate-in fade-in-up duration-700" style={{ animationDelay: `${i * 200}ms` }}>
                <Quote className="h-10 w-10 text-primary/30" />
                <p className="text-2xl font-light text-foreground/80 leading-relaxed">"{quote.text}"</p>
                <div className="h-1 w-16 bg-primary/40"></div>
                <p className="text-sm font-bold uppercase tracking-tighter text-muted-foreground">{quote.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flow Visualization (The "n8n" vibe) */}
      <section className="w-full py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="mb-24 text-center">
            <h2 className="font-headline text-5xl font-bold md:text-7xl mb-6">Cognitive Architecture</h2>
            <p className="text-2xl text-muted-foreground max-w-3xl mx-auto">How we turn static logic into autonomous digital agency.</p>
          </div>

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-12 max-w-6xl mx-auto">
            {processSteps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center group w-full max-w-[250px]">
                <div className="mb-8 relative">
                   <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                   <div className="relative h-24 w-24 rounded-3xl bg-card border border-white/10 flex items-center justify-center shadow-2xl transition-transform duration-500 group-hover:-translate-y-4">
                      {step.icon}
                   </div>
                </div>
                <h3 className="text-2xl font-bold mb-3 font-headline">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[100%] w-full h-[1px] connector-line z-0"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full py-48 bg-background relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 hero-gradient opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge className="bg-primary/20 text-primary mb-8 py-2 px-6 rounded-full text-sm font-bold uppercase tracking-widest">Limited Capacity</Badge>
          <h2 className="font-headline text-5xl font-bold md:text-8xl mb-12">Stop Managing. <br/>Start Scaling.</h2>
          <p className="mx-auto mt-4 max-w-3xl text-2xl text-muted-foreground mb-16 leading-relaxed">
            The era of manual operations is over. Let's design the custom agentic workforce that grows your business while you sleep.
          </p>
          <Button asChild size="lg" className="h-24 px-20 text-3xl font-bold shadow-[0_0_60px_rgba(168,85,247,0.7)] hover:scale-105 transition-all">
            <Link href="/contact">Book Strategy Session</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
