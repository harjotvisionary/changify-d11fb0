import { AppShell } from "@/components/app/AppShell";
import { CustomerTestimonials } from "@/components/app/CustomerTestimonials";
import { FAQAccordion } from "@/components/app/FAQAccordion";
import { FeatureGrid } from "@/components/app/FeatureGrid";
import { FinalCTA } from "@/components/app/FinalCTA";
import { Footer } from "@/components/app/Footer";
import { HeroDashboardPreview } from "@/components/app/HeroDashboardPreview";
import { PricingTiers } from "@/components/app/PricingTiers";

export const metadata = {
  title: "Changify | App",
  description: "Generate, review, and publish changelogs from GitHub PRs.",
  icons: { icon: "/favicon.ico" },
};

export default function AppPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <AppShell />
      <HeroDashboardPreview />
      <FeatureGrid />
      <PricingTiers />
      <CustomerTestimonials />
      <FAQAccordion />
      <FinalCTA />
      <Footer />
    </main>
  );
}