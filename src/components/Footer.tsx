import Logo from "./Logo";

export default function Footer() {
  return (
    <footer id="site-footer" className="border-t border-hairline bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 text-center sm:px-6 lg:px-8">
        <Logo />

        <p className="font-data text-sm text-muted">
          +233 20 402 1636 &middot;{" "}
          <a
            href="mailto:jaydenproperties188@gmail.com"
            className="transition-colors hover:text-accent"
          >
            jaydenproperties188@gmail.com
          </a>
        </p>

        <p className="font-body text-xs text-muted">
          &copy; 2026 Jayden Properties. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
