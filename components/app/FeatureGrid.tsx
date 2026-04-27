import { CheckCircle2, FilePenLine, GitMerge, LucideIcon, Rocket, ShieldCheck, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { fixtures } from "@/lib/client/changify-fixtures";

const iconMap: Record<string, LucideIcon> = {
  "generate changelogs": GitMerge,
  "review drafts": FilePenLine,
  "publish release notes": Rocket,
};

export function FeatureGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr_1.1fr]">
        {fixtures.featureCards.map((feature, index) => {
          const Icon = iconMap[feature.title.toLowerCase()] ?? Sparkles;
          return (
            <Card key={feature.title} className={`group border-border/60 bg-card/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 ${index === 1 ? "lg:mt-8" : index === 2 ? "lg:mt-2" : ""}`}>
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">{feature.body}</p>
                </div>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-foreground">
                {feature.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 rounded-xl border border-border/50 bg-secondary/35 px-3 py-2">
                    <CheckCircle2 className="mt-0.5 size-4 text-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {index === 0 ? <div className="mt-6 rounded-xl border border-border/50 bg-background/60 p-4 text-sm text-muted-foreground">Real sample output is generated from merged PR URLs and saved as editable markdown.</div> : null}
              {index === 1 ? <div className="mt-6 rounded-xl border border-primary/20 bg-primary/10 p-4 text-sm text-primary-foreground">Tone updates persist instantly, so editors can compare revisions before publishing.</div> : null}
              {index === 2 ? <div className="mt-6 rounded-xl border border-border/50 bg-background/60 p-4 text-sm text-muted-foreground">Published releases stay searchable with timestamps and source references.</div> : null}
            </Card>
          );
        })}
      </div>
    </section>
  );
}
