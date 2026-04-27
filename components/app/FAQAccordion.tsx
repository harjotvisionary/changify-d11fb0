"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { fixtures } from "@/lib/client/changify-fixtures";

export function FAQAccordion() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="text-sm uppercase tracking-[0.3em] text-primary">FAQ</p>
        <h2 className="mt-4 font-display text-4xl font-bold text-foreground">Questions teams ask before they publish.</h2>
      </div>
      <AccordionPrimitive.Root type="single" collapsible className="grid gap-4">
        {fixtures.faq.map((item) => (
          <AccordionPrimitive.Item key={item.q} value={item.q} className="rounded-2xl border border-border/60 bg-card/90 px-6">
            <AccordionPrimitive.Header className="flex">
              <AccordionPrimitive.Trigger className="group flex flex-1 items-center justify-between py-5 text-left font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                {item.q}
                <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </AccordionPrimitive.Trigger>
            </AccordionPrimitive.Header>
            <AccordionPrimitive.Content className="pb-5 text-sm leading-6 text-muted-foreground">{item.a}</AccordionPrimitive.Content>
          </AccordionPrimitive.Item>
        ))}
      </AccordionPrimitive.Root>
    </section>
  );
}
