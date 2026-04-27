import Image from "next/image";
import { Quote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { fixtures } from "@/lib/client/changify-fixtures";

export function CustomerTestimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Customers</p>
          <h2 className="mt-4 max-w-md font-display text-4xl font-bold text-foreground">Trusted by teams shipping from GitHub every week.</h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">Engineering leaders and PMs use Changify to turn merged pull requests into release notes they can publish without rewriting from scratch.</p>
          <div className="mt-8 flex items-center gap-3">
            {fixtures.testimonials.map((testimonial, index) => (
              <div key={testimonial.name} className={`flex size-12 items-center justify-center overflow-hidden rounded-full border border-border/60 bg-secondary ${index > 0 ? "-ml-3" : ""}`}>
                <Image src={`https://i.pravatar.cc/96?img=${21 + index}`} alt={testimonial.name} width={48} height={48} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
          <div className="mt-4 text-sm text-muted-foreground">Engineering, product, and founder teams across SaaS and dev tooling.</div>
        </div>
        <div className="grid gap-6">
          {fixtures.testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-border/60 bg-card/90 p-6">
              <Quote className="size-5 text-primary" />
              <p className="mt-4 text-lg leading-8 text-foreground">{testimonial.quote}</p>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-border/60 pt-4">
                <div>
                  <div className="font-medium text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
                <div className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary-foreground">{testimonial.company}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
