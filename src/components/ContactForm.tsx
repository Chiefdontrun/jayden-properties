"use client";

// UI only for this stage — submission wires up once the backend exists.
export default function ContactForm() {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="flex flex-col gap-5 rounded-2xl border border-hairline bg-surface p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-name" className="font-data text-[10px] uppercase tracking-widest text-muted">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            className="rounded-lg border border-hairline bg-bg px-3 py-2.5 font-body text-sm text-text outline-none focus-visible:border-accent"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="font-data text-[10px] uppercase tracking-widest text-muted">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            className="rounded-lg border border-hairline bg-bg px-3 py-2.5 font-body text-sm text-text outline-none focus-visible:border-accent"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-phone" className="font-data text-[10px] uppercase tracking-widest text-muted">
            Phone
          </label>
          <input
            id="contact-phone"
            type="tel"
            className="rounded-lg border border-hairline bg-bg px-3 py-2.5 font-body text-sm text-text outline-none focus-visible:border-accent"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-subject" className="font-data text-[10px] uppercase tracking-widest text-muted">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            className="rounded-lg border border-hairline bg-bg px-3 py-2.5 font-body text-sm text-text outline-none focus-visible:border-accent"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className="font-data text-[10px] uppercase tracking-widest text-muted">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          className="resize-none rounded-lg border border-hairline bg-bg px-3 py-2.5 font-body text-sm text-text outline-none focus-visible:border-accent"
        />
      </div>

      <button
        type="submit"
        className="w-fit rounded-full bg-accent px-6 py-3 font-body text-sm font-semibold text-bg transition-colors hover:bg-accent-hover"
      >
        Send Message
      </button>
    </form>
  );
}
