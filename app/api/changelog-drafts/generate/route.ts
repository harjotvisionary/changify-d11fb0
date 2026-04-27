import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { generateText } from "@/lib/ai";
import { changelogDrafts } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

const nullableText = () => z.preprocess((v) => (v === "" || v === undefined ? null : v), z.string().trim().min(1).nullable());
const requiredText = z.string().trim().min(1);

const bodySchema = z.object({
  repo_url: nullableText(),
  source_pr_urls: z.array(z.string().trim().min(1)).default([]),
  audience: requiredText,
  tone: nullableText(),
  additional_context: nullableText(),
});

function fallbackTitle(audience: string, repoUrl: string | null) {
  return `Changelog draft for ${audience}${repoUrl ? ` - ${repoUrl}` : ""}`;
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

    const body = await req.json().catch(() => ({}));
    const parsed = bodySchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

    const input = parsed.data;
    const prompt = [
      `Audience: ${input.audience}`,
      `Repo URL: ${input.repo_url ?? "none"}`,
      `Source PR URLs:\n${input.source_pr_urls.length ? input.source_pr_urls.join("\n") : "none"}`,
      `Tone: ${input.tone ?? "neutral"}`,
      `Additional context: ${input.additional_context ?? "none"}`,
      "Write a concise changelog draft title, summary, and markdown body.",
      "Return plain text with sections: Title, Summary, Markdown.",
    ].join("\n");

    const generated = await generateText({
      system: "You write product changelog drafts.",
      prompt,
      fallback: () => {
        const title = fallbackTitle(input.audience, input.repo_url);
        const summary = input.additional_context ?? `Updates for ${input.audience}.`;
        const markdown = `# ${title}\n\n${summary}\n\n${input.source_pr_urls.map((u) => `- ${u}`).join("\n")}`;
        return `Title: ${title}\nSummary: ${summary}\nMarkdown:\n${markdown}`;
      },
    });

    const title = generated.match(/^Title:\s*(.+)$/m)?.[1]?.trim() ?? fallbackTitle(input.audience, input.repo_url);
    const summary = generated.match(/^Summary:\s*(.+)$/m)?.[1]?.trim() ?? input.additional_context ?? null;
    const markdown = generated.match(/^Markdown:\s*([\s\S]*)$/m)?.[1]?.trim() ?? generated.trim();
    const now = new Date();

    const [draft] = await db
      .insert(changelogDrafts)
      .values({
        id: crypto.randomUUID(),
        userId: session.user.id,
        repoUrl: input.repo_url,
        sourcePrUrls: JSON.stringify(input.source_pr_urls),
        audience: input.audience,
        tone: input.tone,
        title,
        summary,
        additionalContext: input.additional_context,
        generatedMarkdown: markdown,
        status: "draft",
        publishedAt: null,
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    return NextResponse.json({ draft: { ...draft, source_pr_urls: input.source_pr_urls } }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "internal_server_error" }, { status: 500 });
  }
}