import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/app", label: "Dashboard" },
  { href: "/app/drafts/draft_101", label: "Draft review" },
];

export function AppShell() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/app" className="flex items-center gap-3 font-display text-lg font-bold tracking-tight text-foreground">
          <span className="flex size-9 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary shadow-[0_0_40px_hsl(var(--primary)/0.12)]">
            <Sparkles className="size-4" />
          </span>
          Changify
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
              {link.label}
            </Link>
          ))}
          <Link href="/sign-in" className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Sign in
          </Link>
          <Button asChild>
            <Link href="/sign-up" className="inline-flex items-center gap-2">
              Start free trial <ArrowRight className="size-4" />
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
