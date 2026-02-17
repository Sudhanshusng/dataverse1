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
  Quote
} from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

const businessQuotes = [
  {
    text: "Manual processes are the hidden tax on your company's growth and innovation.",
    author: "Operational Efficiency Lead"
  },
  {
    text: "The future of work isn't humans doing tasks; it's humans managing intelligent agents.",
    author: "AI Strategy Consultant"
  },
  {
    text: "What you're missing isn't data; it's the intelligence to act on it in real-time.",
    author: "Digital Transformation Officer"
  }
];

const offerings = [
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'Custom AI Agentic Services',
    description: 'We build autonomous agents that live in your workflows, making decisions and executing tasks just like a specialized team member.',
    href: '/solutions#ai-agents',
    tag: 'Next-Gen'
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: 'Intelligent Process Automation',
    description: 'Bridge the gap between static data and dynamic action. Our agents automate complex decision-making loops, not just simple clicks.',
    href: '/solutions#automation',
    tag: 'Efficiency'
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Secure Agentic Ecosystems',
    description: 'Security-first AI infrastructure. We ensure your proprietary business logic and data remain isolated and protected.',
    href: '/solutions#security',
    tag: 'Trusted'
  }
];

export default function Home() {
  return (
    <div className="flex flex-col items-center bg-grid">
      {/* Hero Section */}
      <section className="hero-gradient relative flex min-h-[90vh] w-full flex-col items-center justify-center overflow-hidden px-4 py-20 text-center lg:px-8">
        <div className="absolute inset-0 z-0 bg-background/60 backdrop-blur-[1px]"></div>
        
        <div className="relative z-10 flex max-w-5xl flex-col items-center gap-8">
          <Badge variant="outline" className="animate-in fade-in slide-in-from-bottom-4 duration-1000 border-primary/50 bg-primary/10 px-4 py-1 text-primary">
            🚀 The Agentic Revolution is Here
          </Badge>
          
          <h1 className="font-headline text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl animate-in fade-in zoom-in-95 duration-1000">
            Automate Beyond <br />
            <span className="bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent">Static Workflows</span>
          </h1>
          
          <p className="max-w-3xl text-xl text-muted-foreground md:text-2xl animate-in fade-in slide-in-from-top-8 duration-1000 delay-300">
            We build custom AI agents that don't just "chat"—they act. Secure, autonomous, and deeply integrated into your unique business logic.
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row animate-in fade-in slide-in-from-top-8 duration-1000 delay-500">
            <Button asChild size="lg" className="h-14 px-8 text-lg font-bold shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all hover:scale-105 active:scale-95">
              <Link href="/contact">Build Your AI Agent <ArrowRight className="ml-2" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-14 border-primary/20 bg-primary/5 px-8 text-lg font-bold backdrop-blur-sm transition-all hover:bg-primary/10">
              <Link href="/solutions">View Agent Solutions</Link>
            </Button>
          </div>
        </div>
        
        {/* Floating background elements */}
        <div className="absolute top-1/4 left-10 h-64 w-64 rounded-full bg-primary/10 blur-[100px] animate-float"></div>
        <div className="absolute bottom-1/4 right-10 h-64 w-64 rounded-full bg-accent/10 blur-[100px] animate-float delay-1000"></div>
      </section>

      {/* Quote Section */}
      <section className="w-full py-20 bg-card/30 border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {businessQuotes.map((quote, i) => (
              <div key={i} className="flex flex-col gap-4 animate-in fade-in-up duration-700" style={{ animationDelay: `${i * 200}ms` }}>
                <Quote className="h-8 w-8 text-primary/40" />
                <p className="text-xl italic text-foreground/90 leading-relaxed">"{quote.text}"</p>
                <p className="text-sm font-semibold text-muted-foreground">— {quote.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings Section */}
      <section className="w-full py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="font-headline text-4xl font-bold md:text-5xl mb-6">Agentic Capabilities</h2>
            <p className="text-xl text-muted-foreground">Moving past simple automation to intelligent agency. Our custom agents are built to solve your most expensive manual bottlenecks.</p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {offerings.map((item, i) => (
              <Link key={i} href={item.href} className="group">
                <Card className="glow-box h-full border-white/10 bg-card/50 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-primary/50">
                  <CardHeader className="p-8">
                    <div className="mb-6 flex items-center justify-between">
                      <div className="rounded-2xl bg-primary/10 p-4 transition-transform group-hover:scale-110 group-hover:bg-primary/20">
                        {item.icon}
                      </div>
                      <Badge variant="secondary" className="bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        {item.tag}
                      </Badge>
                    </div>
                    <CardTitle className="font-headline text-2xl group-hover:text-primary transition-colors">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="px-8 pb-8">
                    <p className="text-lg text-muted-foreground leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Process Section */}
      <section className="w-full py-24 bg-card/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <h2 className="font-headline text-4xl font-bold md:text-5xl">Why Agentic Services?</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1 h-6 w-6 shrink-0 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">1</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Contextual Understanding</h3>
                    <p className="text-muted-foreground">Unlike static scripts, our agents understand the nuance of your business data and internal culture.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 h-6 w-6 shrink-0 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">2</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Autonomous Execution</h3>
                    <p className="text-muted-foreground">They don't just suggest; they take actions within your existing tools (Slack, Email, CRM, Cloud).</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 h-6 w-6 shrink-0 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">3</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Self-Improving Loops</h3>
                    <p className="text-muted-foreground">Every interaction makes the agent smarter, refining its ability to serve your specific business needs.</p>
                  </div>
                </div>
              </div>
              <Button asChild size="lg" className="mt-8">
                <Link href="/how-it-works">Our Deployment Process</Link>
              </Button>
            </div>
            <div className="flex-1 relative">
              <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full"></div>
              <div className="relative rounded-3xl border border-white/10 bg-card p-12 shadow-2xl">
                <div className="flex flex-col gap-6">
                   <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/5 animate-in slide-in-from-left-4 duration-500">
                      <Workflow className="text-primary h-6 w-6" />
                      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-2/3 animate-pulse"></div>
                      </div>
                   </div>
                   <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/5 animate-in slide-in-from-left-4 duration-500 delay-200">
                      <Layers className="text-accent h-6 w-6" />
                      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-accent w-1/2 animate-pulse"></div>
                      </div>
                   </div>
                   <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/5 animate-in slide-in-from-left-4 duration-500 delay-400">
                      <Sparkles className="text-purple-400 h-6 w-6" />
                      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-400 w-4/5 animate-pulse"></div>
                      </div>
                   </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/10 text-center">
                  <p className="text-sm font-mono text-primary animate-pulse tracking-widest uppercase">Agentic Processing Active</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-32 bg-background border-t border-white/5 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full hero-gradient pointer-events-none opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-headline text-4xl font-bold md:text-6xl mb-8 leading-tight">Stop Building Chatbots.<br />Start Building Agents.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-xl text-muted-foreground mb-12">
            The era of manual process "tax" is over. Empower your team with agents that handle the heavy lifting.
          </p>
          <Button asChild size="lg" className="h-16 px-12 text-xl font-bold shadow-[0_0_30px_rgba(168,85,247,0.5)]">
            <Link href="/contact">Schedule a Free Strategy Call</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
