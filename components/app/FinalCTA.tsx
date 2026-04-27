import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-[linear-gradient(135deg,hsla(208,100%,62%,0.18),hsla(258,92%,68%,0.12),hsla(240,18%,8%,0.96))] p-8 shadow-[0_24px_90px_-30px_hsl(var(--primary)/0.32)] sm:p-12">
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(hsla(0,0%,100%,0.15)_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-primary-foreground/80">Start publishing</p>
            <h2 className="mt-4 font-display text-4xl font-bold text-foreground">Turn PRs into release notes today.</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">Open the dashboard, paste your latest merged pull requests, and ship a changelog your users can actually read.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/app" className="inline-flex items-center gap-2">Open dashboard <ArrowRight className="size-4" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/sign-up">Start free trial</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
