import type { ChangelogDraft, ChangelogDraftListItem } from "./changify-types";

export const fixtures = {
  plans: [
    {
      name: "Free",
      price: "$0",
      cadence: "forever",
      description: "For trying Changify on a few releases.",
      features: ["3 generated drafts per month", "GitHub PR paste-in", "Markdown export"],
    },
    {
      name: "Pro",
      price: "$24",
      cadence: "per seat / month",
      description: "For small teams shipping every week.",
      features: ["Unlimited drafts", "Tone tuning", "Publish history"],
      highlight: true,
    },
    {
      name: "Team",
      price: "$79",
      cadence: "per workspace / month",
      description: "For product teams that review release notes together.",
      features: ["Shared workspace", "Multiple reviewers", "Priority support"],
    },
  ],
  testimonials: [
    {
      quote: "We cut release-note prep from 45 minutes to 5, and the drafts read like our product manager wrote them.",
      name: "Maya Chen",
      role: "Staff Engineer",
      company: "Northstar Labs",
    },
    {
      quote: "The tone controls are the first AI writing feature our PMs actually trust without rewrites.",
      name: "Jonah Reed",
      role: "Product Lead",
      company: "Parcelhouse",
    },
    {
      quote: "Changify turned a pile of merged PRs into a publish-ready update before our deploy finished.",
      name: "Ava Singh",
      role: "Indie Founder",
      company: "Framekit",
    },
  ],
  faq: [
    {
      q: "How accurate is the draft generation?",
      a: "Changify uses the merged PR URLs, repo context, and your chosen audience to draft release notes that stay close to the actual code change. You can edit tone and copy before publishing.",
    },
    {
      q: "Can I publish directly from a draft?",
      a: "Yes. Mark a draft as published from the review screen and keep the history searchable for later releases.",
    },
    {
      q: "Do I need to paste the whole repo?",
      a: "No. Start with one or more merged PR URLs, then add an optional repository URL and context if you want sharper phrasing.",
    },
    {
      q: "What happens if I change the tone?",
      a: "The draft updates immediately when you save, so you can compare a product-friendly, concise, or technical voice before publishing.",
    },
  ],
  featureCards: [
    {
      title: "Generate changelogs",
      body: "Paste merged PR URLs and get a publish-ready first draft in one click.",
      points: ["Audience-aware phrasing", "Built from real merge diffs", "Markdown output ready to review"],
    },
    {
      title: "Review drafts",
      body: "Tune tone, adjust copy, and compare every change against the source summary.",
      points: ["Editable headline and summary", "Revision history preserved", "Side-by-side comparison"],
    },
    {
      title: "Publish release notes",
      body: "Flip the final draft to published and keep a searchable record of what shipped.",
      points: ["Status updates instantly", "Archived release history", "Team-ready handoff"],
    },
  ],
} satisfies {
  plans: Array<{ name: string; price: string; cadence: string; description: string; features: string[]; highlight?: boolean }>;
  testimonials: Array<{ quote: string; name: string; role: string; company: string }>;
  faq: Array<{ q: string; a: string }>;
  featureCards: Array<{ title: string; body: string; points: string[] }>;
};

export const sampleDrafts: ChangelogDraftListItem[] = [
  {
    id: "draft_101",
    repo_url: "https://github.com/changify-labs/portal",
    title: "Q2 release notes",
    audience: "Product teams",
    status: "draft",
    summary: "Polished notes for the last four merged PRs.",
    created_at: 1714003200000,
    published_at: null,
  },
  {
    id: "draft_102",
    repo_url: "https://github.com/changify-labs/api",
    title: "API stability update",
    audience: "Engineering customers",
    status: "published",
    summary: "Explains retries, headers, and rate-limit improvements.",
    created_at: 1713510000000,
    published_at: 1713596400000,
  },
];

export const sampleDraftDetail: ChangelogDraft = {
  id: "draft_101",
  repo_url: "https://github.com/changify-labs/portal",
  source_pr_urls: [
    "https://github.com/changify-labs/portal/pull/188",
    "https://github.com/changify-labs/portal/pull/191",
    "https://github.com/changify-labs/portal/pull/195",
  ],
  audience: "Product teams",
  tone: "Polished and direct",
  title: "Q2 release notes",
  summary: "Polished notes for the last four merged PRs.",
  additional_context: "Highlight speed improvements and the new workflows section.",
  generated_markdown: "## What changed\n- Faster dashboard loading\n- New workflow shortcuts\n- Cleaner release history views",
  status: "draft",
  published_at: null,
  created_at: 1714003200000,
  updated_at: 1714089600000,
};
