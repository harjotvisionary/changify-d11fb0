import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { changelogDrafts } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const rows = await db.select().from(changelogDrafts).orderBy(desc(changelogDrafts.createdAt));
  return NextResponse.json({
    drafts: rows.map((row) => ({
      id: row.id,
      repo_url: row.repoUrl,
      title: row.title,
      audience: row.audience,
      status: row.status,
      summary: row.summary,
      created_at: row.createdAt instanceof Date ? row.createdAt.getTime() : row.createdAt,
      published_at: row.publishedAt instanceof Date ? row.publishedAt.getTime() : row.publishedAt,
    })),
  });
}