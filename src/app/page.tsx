import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import FeaturedListing from "@/components/FeaturedListing";
import SectionHeader from "@/components/SectionHeader";
import ListingCard from "@/components/ListingCard";
import ServiceCard from "@/components/ServiceCard";
import TrustBand from "@/components/TrustBand";
import AreaCard from "@/components/AreaCard";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import CTABanner from "@/components/CTABanner";
import LazyMount from "@/components/LazyMount";
import { listings, listingsByCategory, featuredListingId } from "@/lib/listings";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";

const featured = listings.find((listing) => listing.id === featuredListingId)!;

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Featured" title="Featured Listing" />
          <div className="mt-8">
            <FeaturedListing listing={featured} />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="For Rent" title="Listings for Rent" viewAllHref="/rent" />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {listingsByCategory("rent", 4).map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="For Sale" title="Listings for Sale" viewAllHref="/buy" />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {listingsByCategory("sale", 4).map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Land" title="Land for Sale" viewAllHref="/land" />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {listingsByCategory("land", 4).map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Short Stays" title="Short Stays" viewAllHref="/short-stays" />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {listingsByCategory("short-stay", 4).map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="What We Do" title="Services" />
          <LazyMount minHeight={480}>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard key={service.title} service={service} />
              ))}
            </div>
          </LazyMount>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <TrustBand />
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Where We Work" title="Popular Areas" />
          <LazyMount minHeight={420}>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {areas.map((area) => (
                <AreaCard key={area.name} area={area} />
              ))}
            </div>
          </LazyMount>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Client Stories" title="What Clients Say" />
          <LazyMount minHeight={320}>
            <div className="mt-10">
              <TestimonialCarousel />
            </div>
          </LazyMount>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20 pt-4 sm:px-6 lg:px-8">
          <LazyMount minHeight={280}>
            <CTABanner />
          </LazyMount>
        </section>
      </main>
      <Footer />
    </>
  );
}
