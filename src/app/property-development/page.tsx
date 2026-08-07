import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import FeatureList from "@/components/FeatureList";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Property Development in Accra | Jayden Properties",
  description: "We manage development projects across Accra, from land acquisition to a finished build.",
};

const features = [
  "Land acquisition support, including title verification",
  "Contractor sourcing, vetting, and oversight",
  "Budget tracking and cost control through the build",
  "Timeline management, with regular progress updates",
  "Permit and regulatory navigation with local authorities",
  "Site visits and quality checks at each stage",
];

export default function PropertyDevelopmentPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHeader
          eyebrow="Property Development"
          title="Property Development"
          intro="From an empty plot to a finished building, we manage the project so you're not the one checking the site every day."
        />
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-semibold text-text sm:text-2xl">
            What&rsquo;s included
          </h2>
          <p className="mt-3 max-w-2xl font-body text-sm text-muted sm:text-base">
            Every project is different, so we scope the work with you first and agree on what we&rsquo;re responsible for before anything begins.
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
