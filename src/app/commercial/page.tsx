import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import FilterBar from "@/components/FilterBar";
import ListingCard from "@/components/ListingCard";
import { listingsByCategory } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Commercial Property in Accra | Jayden Properties",
  description: "Office space, retail storefronts, and commercial floors for rent across Accra.",
};

export default function CommercialPage() {
  const listings = listingsByCategory("commercial");

  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHeader
          eyebrow="Commercial"
          title="Commercial Properties"
          intro="Office space, retail storefronts, and commercial floors across Accra."
        />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <FilterBar />
          <h2 className="mt-10 font-display text-xl font-semibold text-text">
            {listings.length} Properties Available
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
