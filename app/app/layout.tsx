import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Changify App",
  description: "AI changelog drafts from GitHub PRs.",
  icons: { icon: "/favicon.ico" },
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
