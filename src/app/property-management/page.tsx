import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import FeatureList from "@/components/FeatureList";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Property Management in Accra | Jayden Properties",
  description: "We manage tenants, maintenance, and rent collection for property owners across Accra.",
};

const features = [
  "Tenant sourcing, screening, and lease management",
  "Rent collection, with transfers to you on a set schedule",
  "Maintenance coordination and vetted contractors",
  "Regular reports, so you know what's happening without asking",
  "Handling issues on-site if you live outside Accra or Ghana",
  "Move-in and move-out inspections",
];

export default function PropertyManagementPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHeader
          eyebrow="Property Management"
          title="Property Management"
          intro="Owning property in Accra shouldn't mean fielding tenant calls at midnight. We handle the day-to-day, so the income comes without the second job."
        />
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-semibold text-text sm:text-2xl">
            What&rsquo;s included
          </h2>
          <p className="mt-3 max-w-2xl font-body text-sm text-muted sm:text-base">
            This is especially useful if you live outside Ghana and can&rsquo;t check on a property yourself. We act as your eyes on the ground.
          </p>
          <div className="mt-8">
            <FeatureList items={features} />
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <CTABanner />
        </div>
      </main>
      <Footer />
    </>
  );
}
