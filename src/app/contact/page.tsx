import type { Metadata } from "next";
import { Phone, Mail } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import MapPlaceholder from "@/components/MapPlaceholder";
import { WHATSAPP_URL } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Contact Us | Jayden Properties",
  description: "Get in touch with Jayden Properties by phone, email, or WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHeader
          eyebrow="Contact Us"
          title="Get in Touch"
          intro="Have a property to buy, rent, sell, or manage? Send a message or reach us directly, whichever is easier for you."
        />

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ContactForm />

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
              <a
                href="tel:+233204021636"
                className="flex items-center gap-3 font-body text-sm text-text transition-colors hover:text-accent sm:text-base"
              >
                <Phone size={18} className="shrink-0 text-accent" />
                +233 20 402 1636
              </a>
              <a
                href="mailto:jaydenproperties188@gmail.com"
                className="flex items-center gap-3 font-body text-sm text-text transition-colors hover:text-accent sm:text-base"
              >
                <Mail size={18} className="shrink-0 text-accent" />
                jaydenproperties188@gmail.com
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-fit items-center justify-center rounded-full bg-accent px-6 py-3 font-body text-sm font-semibold text-bg transition-colors hover:bg-accent-hover"
              >
                Talk to Jayden on WhatsApp
              </a>

              <div className="mt-2 flex items-center gap-3 border-t border-hairline pt-4">
                <span className="font-data text-[10px] uppercase tracking-widest text-muted">
                  Follow us
                </span>
                {/* PLACEHOLDER: TikTok handle TBD from client — shown as pending rather than linking to a guessed URL */}
                <span
                  role="img"
                  aria-label="TikTok link coming soon"
                  title="TikTok link coming soon"
                  className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full border border-hairline text-muted opacity-60"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M16.5 2h-3.2v13.6c0 1.55-1.25 2.8-2.8 2.8a2.8 2.8 0 0 1 0-5.6c.26 0 .5.03.75.09V9.6a6 6 0 1 0 5.25 5.95V9.2c1.2.9 2.68 1.43 4.3 1.43V7.4c-2.3 0-4.3-1.6-4.3-3.6V2Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </div>
            </div>

            <MapPlaceholder />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
