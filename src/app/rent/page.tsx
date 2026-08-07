import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import FilterBar from "@/components/FilterBar";
import ListingCard from "@/components/ListingCard";
import { listingsByCategory } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Property for Rent in Accra | Jayden Properties",
  description: "Browse apartments and houses for rent across Accra, verified and ready to move into.",
};

export default function RentPage() {
  const listings = listingsByCategory("rent");

  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHeader
          eyebrow="For Rent"
          title="Property for Rent"
          intro="We list apartments and houses across Accra that are actually available, and we pick up the phone when you have questions about one."
        />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <FilterBar />
          <h2 className="mt-10 font-display text-xl font-semibold text-text">
            {listings.length} Homes for Rent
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
