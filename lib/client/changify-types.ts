export type DraftStatus = "draft" | "published";

export type ChangelogDraft = {
  id: string;
  repo_url: string | null;
  source_pr_urls: string[];
  audience: string;
  tone: string | null;
  title: string;
  summary: string | null;
  additional_context: string | null;
  generated_markdown: string;
  status: DraftStatus | string;
  published_at: number | null;
  created_at: number;
  updated_at: number;
};

export type ChangelogDraftListItem = {
  id: string;
  repo_url: string | null;
  title: string;
  audience: string;
  status: string;
  summary: string | null;
  created_at: number;
  published_at: number | null;
};

export type GenerateDraftInput = {
  repo_url: string | null;
  source_pr_urls: string[];
  audience: string;
  tone: string | null;
  additional_context: string | null;
};

export type UpdateDraftInput = {
  title: string | null;
  summary: string | null;
  audience: string | null;
  tone: string | null;
  generated_markdown: string | null;
  status: string | null;
  additional_context: string | null;
};
