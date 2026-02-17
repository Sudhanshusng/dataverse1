
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import CtaSection from '@/components/shared/cta-section';
import { ArrowRight, Bot, Sparkles, BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const blogPosts = [
  {
    title: 'The Death of the Chatbot: Why Agents are the Future of Enterprise AI',
    description: 'Stop thinking about chatbots that answer questions. Start thinking about agents that execute entire workflows independently.',
    category: 'Agentic Era',
    image: PlaceHolderImages.find((img) => img.id === 'blog-agent-future'),
    author: 'Dataverse Strategy',
    date: 'Nov 12, 2023',
    href: '#',
    fullContent: `The era of the "Simple Chatbot" is coming to a rapid close. While the first wave of Generative AI was about retrieval and summarization (RAG), the second wave is about **Agency**. \n\nWhat is the difference? A chatbot tells you how to book a flight. An agent asks for your preferences, searches the options, handles the payment, and sends you the confirmation. For businesses, this means moving beyond passive information systems to active digital coworkers. \n\nAt Dataverse, we are building systems that don't just "talk" to your data—they act on it. By giving AI agents access to your internal APIs and SaaS tools (Salesforce, Slack, AWS), we enable them to handle repetitive high-stakes logic without human hand-holding. The future isn't a better chat window; it's a silent workforce that executes while you sleep.`,
  },
  {
    title: 'Giving Your AI Hands: The Power of Tool-Use in Agentic Systems',
    description: 'An AI with reasoning but no tools is just a dreamer. We explore how to safely connect agents to your core business infrastructure.',
    category: 'Engineering',
    image: PlaceHolderImages.find((img) => img.id === 'blog-tools'),
    author: 'Dataverse Team',
    date: 'Nov 05, 2023',
    href: '#',
    fullContent: `An LLM is a powerful brain, but without "hands," its impact is limited to text generation. In the world of agentic services, "hands" are what we call **Tools**. \n\nTools are effectively functions that the AI can choose to call. If an agent is tasked with resolving a customer refund, it needs a tool to check the order status, a tool to calculate the refund eligibility, and a tool to trigger the payment gateway. \n\nEngineering these connections requires a "Security-First" mindset. At Dataverse, we specialize in building these secure boundaries, ensuring that while an agent has the "hands" to work, it operates within strict, human-defined guardrails. We leverage schemas and type-safe interfaces to ensure that an agent's actions are predictable, auditable, and always beneficial to the business.`,
  },
  {
    title: 'Secure Agentic Ecosystems: Protecting Your Proprietary Logic',
    description: 'How to deploy autonomous agents without sacrificing data sovereignty or cybersecurity.',
    category: 'Security',
    image: PlaceHolderImages.find((img) => img.id === 'blog-security-ecosystem'),
    author: 'Dataverse Strategy',
    date: 'Oct 28, 2023',
    href: '#',
    fullContent: `The biggest barrier to enterprise AI adoption isn't technology—it's trust. Deploying autonomous agents that can take actions in your environment introduces new security vectors. \n\nHow do you ensure an agent doesn't overstep its bounds? How do you prevent "prompt injection" from triggering unauthorized API calls? \n\nOur approach focuses on **Sovereign Agency**. This means deploying agents within your private cloud (VPC), using identity-based access controls for the agents themselves, and implementing real-time monitoring of all agent actions. We treat agents not just as software, but as users with specific permissions. By auditing every tool-call and using LLM-based supervisors to oversee execution, we create a secure ecosystem where agency can flourish without compromising safety.`,
  },
];

export default function BlogPage() {
  return (
    <>
      <div className="container mx-auto px-4 py-24 lg:px-8">
        <div className="mb-20 text-center animate-in fade-in slide-in-from-top-5 duration-700">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Agentic Insights</Badge>
          <h1 className="font-headline text-5xl font-extrabold tracking-tight sm:text-7xl mb-6">
            The Agentic Frontier
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-xl text-muted-foreground leading-relaxed">
            Exploration and analysis on the future of autonomous business agency and intelligent execution.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-10">
          {blogPosts.map((post, i) => (
            <div key={post.title} className="animate-in fade-in-up duration-500" style={{ animationDelay: `${i * 150 + 200}ms`}}>
                <AccordionItem value={post.title} className="border-b-0">
                <Card className="group flex flex-col overflow-hidden border-white/10 bg-card/50 backdrop-blur-sm transition-all duration-500 hover:border-primary/30">
                    {post.image && (
                    <div className="relative h-72 w-full overflow-hidden">
                        <Image
                        src={post.image.imageUrl}
                        alt={post.description}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                        data-ai-hint={post.image.imageHint}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent"></div>
                    </div>
                    )}
                    <CardHeader className="space-y-4">
                      <div className="flex items-center gap-4">
                        <Badge variant="secondary" className="bg-primary/10 text-primary">{post.category}</Badge>
                        <span className="text-sm text-muted-foreground">{post.date}</span>
                      </div>
                      <CardTitle className="font-headline text-3xl group-hover:text-primary transition-colors">{post.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-xl text-muted-foreground leading-relaxed">{post.description}</p>
                    </CardContent>
                    <CardFooter className="flex justify-between items-center pt-6 border-t border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                          <BrainCircuit className="h-5 w-5 text-primary" />
                        </div>
                        <span className="font-bold text-foreground/80">{post.author}</span>
                      </div>
                      <AccordionTrigger asChild>
                        <Button variant="link" className="group p-0 text-lg font-bold text-primary no-underline hover:no-underline">
                            <span className='group-data-[state=open]:hidden'>Read Article</span>
                            <span className='group-data-[state=closed]:hidden'>Minimize</span>
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-data-[state=open]:rotate-90" />
                        </Button>
                      </AccordionTrigger>
                    </CardFooter>
                    <AccordionContent>
                        <CardContent className="pt-8 pb-12 space-y-6 text-xl text-muted-foreground leading-relaxed max-w-4xl">
                            {post.fullContent.split('\n\n').map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: p.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') }}></p>)}
                        </CardContent>
                    </AccordionContent>
                </Card>
                </AccordionItem>
            </div>
          ))}
        </Accordion>
      </div>
      <CtaSection />
    </>
  );
}
