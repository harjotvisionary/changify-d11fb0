import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { changelogDrafts } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

const nullableText = () => z.preprocess((v) => (v === "" || v === undefined ? null : v), z.string().trim().min(1).nullable());
const updateSchema = z.object({
  title: nullableText().optional(),
  summary: nullableText().optional(),
  audience: nullableText().optional(),
  tone: nullableText().optional(),
  generated_markdown: nullableText().optional(),
  status: nullableText().optional(),
  additional_context: nullableText().optional(),
});

function toDraft(row: typeof changelogDrafts.$inferSelect) {  return {
    id: row.id,
    repo_url: row.repoUrl,
    source_pr_urls: JSON.parse(row.sourcePrUrls || "[]") as string[],
    audience: row.audience,
    tone: row.tone,
    title: row.title,
    summary: row.summary,
    additional_context: row.additionalContext,
    generated_markdown: row.generatedMarkdown,
    status: row.status,
    published_at: row.publishedAt instanceof Date ? row.publishedAt.getTime() : row.publishedAt,
    created_at: row.createdAt instanceof Date ? row.createdAt.getTime() : row.createdAt,
    updated_at: row.updatedAt instanceof Date ? row.updatedAt.getTime() : row.updatedAt,
  };
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { id } = await params;
  const rows = await db.select().from(changelogDrafts).where(eq(changelogDrafts.id, id)).limit(1);
  if (!rows[0]) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json({ draft: toDraft(rows[0]) });
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    const { id } = await params;
    const body = await req.json().catch(() => ({}));
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    const data = parsed.data;
    const patch: Record<string, unknown> = {};
    if (data.title !== undefined) patch.title = data.title;
    if (data.summary !== undefined) patch.summary = data.summary;
    if (data.audience !== undefined) patch.audience = data.audience;
    if (data.tone !== undefined) patch.tone = data.tone;
    if (data.generated_markdown !== undefined) patch.generatedMarkdown = data.generated_markdown;
    if (data.status !== undefined) patch.status = data.status;
    if (data.additional_context !== undefined) patch.additionalContext = data.additional_context;
    patch.updatedAt = new Date();
    const rows = await db.update(changelogDrafts).set(patch).where(eq(changelogDrafts.id, id)).returning();
    if (!rows[0]) return NextResponse.json({ error: "not_found" }, { status: 404 });
    return NextResponse.json({ draft: toDraft(rows[0]) });
  } catch {
    return NextResponse.json({ error: "internal_server_error" }, { status: 500 });
  }
}