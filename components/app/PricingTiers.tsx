import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { fixtures } from "@/lib/client/changify-fixtures";

export function PricingTiers() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-primary">Pricing</p>
        <h2 className="mt-4 font-display text-4xl font-bold text-foreground">Simple plans for shipping teams.</h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {fixtures.plans.map((plan) => (
          <Card key={plan.name} className={`relative p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 ${plan.highlight ? "border-primary/40 bg-[linear-gradient(180deg,hsla(208,100%,62%,0.14),hsla(240,18%,8%,0.94))] shadow-[0_20px_80px_-20px_hsl(var(--primary)/0.35)]" : "border-border/60 bg-card/90"}`}>
            {plan.highlight ? <div className="absolute right-4 top-4 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary-foreground">Most popular</div> : null}
            <div className="text-sm uppercase tracking-[0.24em] text-muted-foreground">{plan.name}</div>
            <div className="mt-4 flex items-end gap-2">
              <span className="font-display text-5xl font-bold text-foreground">{plan.price}</span>
              <span className="pb-1 text-sm text-muted-foreground">{plan.cadence}</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{plan.description}</p>
            <ul className="mt-6 space-y-3 text-sm text-foreground">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check className="size-4 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-8 w-full">
              <Link href={plan.name === "Team" ? "/sign-up" : "/app"}>{plan.highlight ? "Start Pro" : `Choose ${plan.name}`}</Link>
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}
