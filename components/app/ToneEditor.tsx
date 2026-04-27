"use client";

import * as React from "react";
import { Textarea } from "@/components/ui/textarea";

export function ToneEditor({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <Textarea value={value} onChange={(e) => onChange(e.target.value)} className="min-h-40 bg-input text-foreground" placeholder="Polished and direct, with concise product language." />;
}
