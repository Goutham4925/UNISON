export default function Footer() {
  return (
    <footer className="border-t border-line px-6 pb-10 pt-16 md:px-12">
      <div className="mb-16 flex flex-col justify-between gap-10 md:flex-row">
        <div>
          <p className="font-display mb-4 text-2xl font-bold tracking-tight">
            UNISON<span className="text-accent">*</span>
          </p>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            A collective of branding, software and architecture companies
            taking on whole projects as one force.
          </p>
        </div>

        <nav aria-label="Footer" className="flex gap-16">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-muted">
              Explore
            </p>
            <ul className="space-y-3 text-sm">
              <li><a href="#manifesto" className="transition-opacity hover:opacity-60">Manifesto</a></li>
              <li><a href="#disciplines" className="transition-opacity hover:opacity-60">Disciplines</a></li>
              <li><a href="#process" className="transition-opacity hover:opacity-60">Process</a></li>
              <li><a href="#work" className="transition-opacity hover:opacity-60">Work</a></li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-muted">
              Contact
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:hello@unison.collective" className="transition-opacity hover:opacity-60">
                  hello@unison.collective
                </a>
              </li>
              <li>
                <a href="#join" className="transition-opacity hover:opacity-60">
                  Become a member
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <p
        aria-hidden
        className="font-display select-none text-center text-[14vw] leading-none font-bold uppercase tracking-tight text-foreground/5"
      >
        One Force
      </p>

      <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-muted md:flex-row">
        <p>© {new Date().getFullYear()} UNISON Collective. All rights reserved.</p>
        <p>Many companies. One force.</p>
      </div>
    </footer>
  );
}
