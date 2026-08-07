import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import FilterBar from "@/components/FilterBar";
import ListingCard from "@/components/ListingCard";
import { listingsByCategory } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Short Stays in Accra | Jayden Properties",
  description: "Furnished short-stay apartments across Accra for business trips, holidays, and everything in between.",
};

export default function ShortStaysPage() {
  const listings = listingsByCategory("short-stay");

  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHeader
          eyebrow="Short Stays"
          title="Short Stays"
          intro="Furnished apartments across Accra, ready whenever you land. Book for a few nights or a few weeks, no long lease required."
        />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <FilterBar />
          <h2 className="mt-10 font-display text-xl font-semibold text-text">
            {listings.length} Places Available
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
