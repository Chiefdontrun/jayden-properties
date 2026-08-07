import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import SectionHeader from "@/components/SectionHeader";
import TrustBand from "@/components/TrustBand";
import TeamPlaceholder from "@/components/TeamPlaceholder";

export const metadata: Metadata = {
  title: "About Us | Jayden Properties",
  description: "Jayden Properties helps people buy, rent, sell, and manage property in Accra.",
};

const values = [
  {
    title: "Straight Answers",
    description: "If a deal doesn't look right, we say so, even when it means walking away from a sale.",
  },
  {
    title: "Local Knowledge",
    description: "We work in Accra's neighborhoods every week, not just when a listing needs photos.",
  },
  {
    title: "Follow-Through",
    description: "Closing a deal isn't the finish line. We stay reachable after the keys change hands.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHeader
          eyebrow="About Us"
          title="Building Trust. Opening Doors."
          intro="We started Jayden Properties because too many people we knew got burned buying or renting property in Accra, and we figured there had to be a better way to do this."
        />

        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 font-body text-sm text-muted sm:text-base">
            <p>
              We started small, helping friends and family check land documents before they signed anything. Word got around, and what began as favors turned into a full agency covering sales, rentals, land, short stays, and property management across Accra.
            </p>
            <p>
              The name still means what it did on day one. Trust, because too many property deals in this city run on guesswork and good faith alone. Doors, because the right home or plot can change what&apos;s possible for a family or a business, and we want to be the ones who help people get there.
            </p>
            <p>
              We&apos;re still a small team, which means you deal with people who actually know your file, not a call center reading from a script.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="What We Value" title="How We Work" />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-hairline bg-surface p-6">
                <h3 className="font-display text-lg font-semibold text-text">{value.title}</h3>
                <p className="mt-2 font-body text-sm text-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <TrustBand />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="The Team" title="Meet the Team" />
          <div className="mt-8">
            <TeamPlaceholder />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
