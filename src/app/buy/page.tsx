import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import FilterBar from "@/components/FilterBar";
import ListingCard from "@/components/ListingCard";
import { listingsByCategory } from "@/lib/listings";

export const metadata: Metadata = {
  title: "Property for Sale in Accra | Jayden Properties",
  description: "Browse homes for sale across Accra, verified and ready to view.",
};

export default function BuyPage() {
  const listings = listingsByCategory("sale");

  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHeader
          eyebrow="For Sale"
          title="Property for Sale"
          intro="Buying in Accra shouldn't mean guessing whether the paperwork holds up. Every home listed here has been checked, and we stay with you through the process, not just the viewing."
        />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <FilterBar />
          <h2 className="mt-10 font-display text-xl font-semibold text-text">
            {listings.length} Homes for Sale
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
