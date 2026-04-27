import type { Metadata } from "next";
import { AuthCard } from "@/components/app/AuthCard";
import { EmailSignInForm } from "@/components/app/EmailSignInForm";

export const metadata: Metadata = {
  title: "Sign in | Changify",
  description: "Sign in to Changify.",
  icons: { icon: "/favicon.ico" },
};

export default function SignInPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-16 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md">
        <AuthCard title="Welcome back" description="Sign in with email and password to continue drafting and publishing release notes.">
          <EmailSignInForm />
          <p className="mt-6 text-sm text-muted-foreground">Your drafts and published notes stay in your workspace history so you can pick up right where you left off.</p>
        </AuthCard>
      </div>
    </main>
  );
}
