import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ArrowRight, 
  Bot, 
  Cpu, 
  Zap, 
  ShieldCheck, 
  Workflow,
  Layers,
  Sparkles,
  Quote,
  CheckCircle2,
  Terminal,
  MousePointer2
} from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

const businessQuotes = [
  {
    text: "Chatbots answer questions. Agents solve problems. The difference is the bottom line.",
    author: "Enterprise AI Architect"
  },
  {
    text: "Manual process debt is the silent killer of modern scale. Agency is the cure.",
    author: "COO, Fortune 500 Tech"
  },
  {
    text: "We don't need more dashboards. We need digital coworkers that can actually click 'Submit'.",
    author: "Head of Digital Transformation"
  }
];

const offerings = [
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'Autonomous Digital Coworkers',
    description: 'We build agents that possess long-term memory and the ability to use your internal tools to execute end-to-end business missions.',
    href: '/solutions#ai-agents',
    tag: 'Autonomous'
  },
  {
    icon: <Workflow className="h-10 w-10 text-primary" />,
    title: 'Agentic Workflow Orchestration',
    description: 'Moving beyond linear scripts. Our multi-agent systems collaborate to handle edge cases and complex decision-making loops.',
    href: '/solutions#automation',
    tag: 'Orchestration'
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Secure Agentic Boundaries',
    description: 'Proprietary agents that live inside your VPC. We ensure your business logic never leaves your secure perimeter.',
    href: '/solutions#security',
    tag: 'Enterprise'
  }
];

const processSteps = [
  {
    step: '01',
    title: 'Agentic Strategy',
    description: 'We identify your most expensive manual bottlenecks and map out the decision-logic required for an agent to take over.',
  },
  {
    step: '02',
    title: 'Tooling & Integration',
    description: 'We connect your agent to the "hands" it needs—APIs, Databases, and SaaS tools—enabling it to act within your ecosystem.',
  },
  {
    step: '03',
    title: 'Cognitive Architecture',
    description: 'Designing the agent\'s memory and reasoning loops using state-of-the-art frameworks like LangGraph and Genkit.',
  },
  {
    step: '04',
    title: 'Secure Deployment',
    description: 'Deploying your autonomous workers within a secure, monitored environment with human-in-the-loop safeguards.',
  }
];

export default function Home() {
  return (
    <div className="flex flex-col items-center bg-grid">
      {/* Hero Section */}
      <section className="hero-gradient relative flex min-h-[95vh] w-full flex-col items-center justify-center overflow-hidden px-4 py-20 text-center lg:px-8">
        <div className="absolute inset-0 z-0 bg-background/60 backdrop-blur-[1px]"></div>
        
        <div className="relative z-10 flex max-w-5xl flex-col items-center gap-8">
          <Badge variant="outline" className="animate-in fade-in slide-in-from-bottom-4 duration-1000 border-primary/50 bg-primary/10 px-4 py-1 text-primary">
            ✨ Stop Prompting. Start Executing.
          </Badge>
          
          <h1 className="font-headline text-6xl font-extrabold tracking-tight sm:text-8xl lg:text-9xl animate-in fade-in zoom-in-95 duration-1000">
            Build Your <br />
            <span className="bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent">Agentic Workforce</span>
          </h1>
          
          <p className="max-w-3xl text-xl text-muted-foreground md:text-3xl animate-in fade-in slide-in-from-top-8 duration-1000 delay-300">
            We deliver custom AI agents that don't just talk—they **act**. Secure, autonomous, and integrated into your core business tools.
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row animate-in fade-in slide-in-from-top-8 duration-1000 delay-500">
            <Button asChild size="lg" className="h-16 px-10 text-xl font-bold shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all hover:scale-105 active:scale-95">
              <Link href="/contact">Deploy Your First Agent <ArrowRight className="ml-2" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-16 border-primary/20 bg-primary/5 px-10 text-xl font-bold backdrop-blur-sm transition-all hover:bg-primary/10">
              <Link href="/solutions">Explore Solutions</Link>
            </Button>
          </div>
        </div>
        
        {/* Animated Background Icons */}
        <div className="absolute top-1/4 left-10 opacity-20 animate-float hidden lg:block">
          <Terminal className="h-16 w-16 text-primary" />
        </div>
        <div className="absolute bottom-1/4 right-10 opacity-20 animate-float delay-1000 hidden lg:block">
          <MousePointer2 className="h-16 w-16 text-accent" />
        </div>
      </section>

      {/* Quote Section */}
      <section className="w-full py-24 bg-card/30 border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {businessQuotes.map((quote, i) => (
              <div key={i} className="flex flex-col gap-6 animate-in fade-in-up duration-700" style={{ animationDelay: `${i * 200}ms` }}>
                <Quote className="h-10 w-10 text-primary/40" />
                <p className="text-2xl font-light text-foreground/90 leading-relaxed italic">"{quote.text}"</p>
                <div className="h-1 w-12 bg-primary/30"></div>
                <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{quote.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings Section */}
      <section className="w-full py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-20 text-center max-w-4xl mx-auto">
            <h2 className="font-headline text-5xl font-bold md:text-7xl mb-8">Agentic Capabilities</h2>
            <p className="text-2xl text-muted-foreground">Traditional automation is a script. Agency is a partner. We build the latter.</p>
          </div>
          
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {offerings.map((item, i) => (
              <Link key={i} href={item.href} className="group">
                <Card className="glow-box h-full border-white/10 bg-card/50 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-primary/50">
                  <CardHeader className="p-10">
                    <div className="mb-8 flex items-center justify-between">
                      <div className="rounded-3xl bg-primary/10 p-5 transition-transform group-hover:scale-110 group-hover:bg-primary/20">
                        {item.icon}
                      </div>
                      <Badge variant="secondary" className="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors text-sm py-1 px-3">
                        {item.tag}
                      </Badge>
                    </div>
                    <CardTitle className="font-headline text-3xl group-hover:text-primary transition-colors mb-4">{item.title}</CardTitle>
                    <p className="text-xl text-muted-foreground leading-relaxed">{item.description}</p>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works (Consolidated) */}
      <section className="w-full py-32 bg-secondary/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="flex-1 space-y-10">
              <Badge className="bg-accent/10 text-accent border-accent/20">The Deployment Path</Badge>
              <h2 className="font-headline text-5xl font-bold md:text-7xl">From Blueprint <br/><span className="text-primary">to Agency</span></h2>
              <div className="space-y-12 mt-12">
                {processSteps.map((step, i) => (
                  <div key={i} className="flex gap-8 group">
                    <span className="font-headline text-5xl font-bold text-primary/20 group-hover:text-primary/100 transition-colors duration-500">{step.step}</span>
                    <div className="space-y-2 pt-2">
                      <h3 className="text-2xl font-bold">{step.title}</h3>
                      <p className="text-lg text-muted-foreground max-w-md">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex-1 relative w-full">
              <div className="absolute inset-0 bg-primary/10 blur-[150px] rounded-full"></div>
              <div className="relative border border-white/10 bg-card/80 backdrop-blur-md p-10 rounded-[3rem] shadow-2xl overflow-hidden">
                <div className="flex flex-col gap-8">
                  <div className="flex items-center gap-6 p-6 rounded-2xl border border-white/5 bg-white/5">
                    <Terminal className="text-primary h-8 w-8" />
                    <div className="space-y-2 flex-1">
                      <div className="h-1.5 bg-primary/40 rounded-full w-full"></div>
                      <div className="h-1.5 bg-primary/20 rounded-full w-2/3"></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 p-6 rounded-2xl border border-white/5 bg-white/5 translate-x-4">
                    <Workflow className="text-accent h-8 w-8" />
                    <div className="space-y-2 flex-1">
                      <div className="h-1.5 bg-accent/40 rounded-full w-4/5"></div>
                      <div className="h-1.5 bg-accent/20 rounded-full w-1/2"></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 p-6 rounded-2xl border border-white/5 bg-white/5 translate-x-8">
                    <Bot className="text-purple-400 h-8 w-8" />
                    <div className="space-y-2 flex-1">
                      <div className="h-1.5 bg-purple-400/40 rounded-full w-full"></div>
                      <div className="h-1.5 bg-purple-400/20 rounded-full w-3/4"></div>
                    </div>
                  </div>
                </div>
                <div className="mt-12 pt-8 border-t border-white/10 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-mono text-xs uppercase tracking-widest animate-pulse">
                    <span className="h-2 w-2 rounded-full bg-primary"></span>
                    Agent Training In Progress
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full py-40 bg-background border-t border-white/5 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full hero-gradient pointer-events-none opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-headline text-5xl font-bold md:text-8xl mb-10 leading-tight">Ready to activate <br/>your digital workers?</h2>
          <p className="mx-auto mt-4 max-w-3xl text-2xl text-muted-foreground mb-16">
            The era of "just chatting" is over. Empower your team with agents that actually do the work.
          </p>
          <Button asChild size="lg" className="h-20 px-16 text-2xl font-bold shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:scale-105 transition-all">
            <Link href="/contact">Book an Agentic Strategy Call</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
