import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import FilterBar from "@/components/FilterBar";
import ListingCard from "@/components/ListingCard";
import { listingsByCategory } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Land for Sale in Accra | Jayden Properties",
  description: "Browse registered land parcels for sale across Accra, checked for clean title before they're listed.",
};

export default function LandPage() {
  const listings = listingsByCategory("land");

  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHeader
          eyebrow="Land"
          title="Land for Sale"
          intro="Buying land in Accra has a reputation for going wrong. We check title and documentation on every plot before it's listed, so you know what you're actually buying."
        />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <FilterBar />
          <h2 className="mt-10 font-display text-xl font-semibold text-text">
            {listings.length} Plots Available
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
