import type { Metadata } from "next";
import { AuthCard } from "@/components/app/AuthCard";
import { EmailSignUpForm } from "@/components/app/EmailSignUpForm";

export const metadata: Metadata = {
  title: "Sign up | Changify",
  description: "Create a Changify account.",
  icons: { icon: "/favicon.ico" },
};

export default function SignUpPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-16 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md">
        <AuthCard title="Create your account" description="Use email and password to start generating changelogs from your merged PRs.">
          <EmailSignUpForm />
          <p className="mt-6 text-sm text-muted-foreground">Trusted by teams that publish from GitHub every week. No social login, no magic link, just the fast path to your app.</p>
        </AuthCard>
      </div>
    </main>
  );
}
