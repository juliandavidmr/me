import { frame } from './Navbar';

const Footer = () => (
  <footer
    className="mt-[var(--section-gap-s)] pb-[var(--space-xl)] text-ink-2"
    id="contact"
  >
    <div className={frame}>
      <div className="flex flex-wrap items-center justify-between gap-[var(--space-md)] border-t border-rule py-[var(--space-xl)]">
        <h2 className="m-0">Let’s build something useful.</h2>
        <a
          className="btn btn--secondary"
          href="mailto:iamjuliand.retype181@aleeas.com"
        >
          Get in touch
        </a>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-[var(--space-lg)] gap-y-[var(--space-sm)] font-display text-sm font-medium text-muted [font-variation-settings:'opsz'_12]">
        <nav
          className="flex flex-wrap items-center gap-x-[var(--space-lg)] gap-y-[var(--space-sm)] text-ink"
          aria-label="Social and feed links"
        >
          <a
            className="whitespace-nowrap"
            href="https://github.com/juliandavidmr"
            rel="me noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="whitespace-nowrap"
            href="https://www.linkedin.com/in/juliandavidmr/"
            rel="me noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="whitespace-nowrap"
            href="https://claude.ai/u/iamjuliand"
            rel="me noopener noreferrer"
          >
            Claude
          </a>
          <a className="whitespace-nowrap" href="/rss.xml">
            RSS
          </a>
        </nav>
        <a
          className="whitespace-nowrap no-underline hover:text-ink"
          href="/dead-projects/"
          rel="nofollow"
        >
          Dead projects
        </a>
        <span>© {new Date().getFullYear()} Julian David</span>
      </div>
    </div>
  </footer>
);

export { Footer };
