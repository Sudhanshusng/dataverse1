import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';

const footerLinks = [
  { href: '/solutions', label: 'Solutions' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/blog', label: 'Blog' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/40 bg-background pt-20 pb-10">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-3">
          <div className="flex flex-col items-start gap-6">
            <Link href="/" className="flex items-center gap-3">
              <BrainCircuit className="h-10 w-10 text-primary" />
              <span className="font-headline text-3xl font-bold tracking-tighter">Dataverse</span>
            </Link>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Pioneering the Agentic Era. We build digital workers that execute your business logic autonomously and securely.
            </p>
          </div>
          <div className="col-span-1 md:col-span-2">
            <div className="grid grid-cols-2 gap-12 sm:grid-cols-3">
              <div className="space-y-6">
                <h3 className="font-headline text-lg font-bold text-foreground uppercase tracking-widest">Capabilities</h3>
                <ul className="space-y-4">
                  <li><Link href="/solutions#ai-agents" className="text-lg text-muted-foreground hover:text-primary transition-colors">Digital Coworkers</Link></li>
                  <li><Link href="/solutions#automation" className="text-lg text-muted-foreground hover:text-primary transition-colors">Agentic Workflows</Link></li>
                  <li><Link href="/solutions#security" className="text-lg text-muted-foreground hover:text-primary transition-colors">Secure Agency</Link></li>
                </ul>
              </div>
              <div className="space-y-6">
                <h3 className="font-headline text-lg font-bold text-foreground uppercase tracking-widest">Company</h3>
                <ul className="space-y-4">
                  {footerLinks.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} className="text-lg text-muted-foreground hover:text-primary transition-colors">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <h3 className="font-headline text-lg font-bold text-foreground uppercase tracking-widest">Connect</h3>
                <ul className="space-y-4">
                    <li><a href="mailto:contactdataverselabs@gmail.com" className="text-lg text-muted-foreground hover:text-primary transition-colors">Email Us</a></li>
                    <li><Link href="#" className="text-lg text-muted-foreground hover:text-primary transition-colors">LinkedIn</Link></li>
                    <li><Link href="#" className="text-lg text-muted-foreground hover:text-primary transition-colors">Twitter (X)</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground">
          <p>&copy; {currentYear} Dataverse Labs. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
