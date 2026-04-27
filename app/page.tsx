import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Changify — AI Changelogs from GitHub PRs",
  description:
    "AI changelogs from GitHub PRs that read like a PM wrote them—polished, audience-aware, and ready to publish.",
  openGraph: {
    title: "Changify — AI Changelogs from GitHub PRs",
    description:
      "AI changelogs from GitHub PRs that read like a PM wrote them—polished, audience-aware, and ready to publish.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Changify — AI Changelogs from GitHub PRs",
    description:
      "AI changelogs from GitHub PRs that read like a PM wrote them—polished, audience-aware, and ready to publish.",
  },
};

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-24">
      <div className="mb-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        shipped by moonshift
      </div>
      <h1 className="text-5xl font-semibold tracking-tight text-foreground md:text-6xl">
        Changify
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
        AI changelogs from GitHub PRs that read like a PM wrote them—polished,
        audience-aware, and ready to publish.
      </p>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-5 text-card-foreground">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">
            the idea
          </div>
          <p className="mt-2 text-sm">
            Turn merged pull requests into release notes your users actually want
            to read.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-5 text-card-foreground">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">
            what ships next
          </div>
          <ul className="mt-2 list-disc pl-5 text-sm">
            <li>auth + database wired via Better Auth + Drizzle</li>
            <li>api routes extend from <code>app/api/</code></li>
            <li>owned repo, owned URL, owned launch</li>
          </ul>
        </div>
      </div>

      <div className="mt-12 text-xs text-muted-foreground">
        scaffold + deploy pipeline by{" "}
        <a
          className="text-primary hover:underline"
          href="https://github.com/HarjjotSinghh/moonshift-opencode"
        >
          Moonshift on OpenCode
        </a>{" "}
        · built at India&apos;s First OpenCode Buildathon
      </div>
    </main>
  );
}