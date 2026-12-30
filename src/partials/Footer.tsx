import { cn } from '@/utils/cn';

import { frame } from './Navbar';

const Footer = () => (
  <footer
    className="mt-[var(--section-gap-s)] border-t-[length:var(--rule-heavy)] border-ink bg-paper-2 text-ink-2"
    id="contact"
  >
    <div
      className={cn(
        frame,
        'grid gap-[var(--gap-columns)] py-[var(--space-2xl)] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-start',
      )}
    >
      <div>
        <h2 className="m-0 font-display text-[var(--text-section)] font-extrabold tracking-display text-ink [font-variation-settings:'wdth'_75,'opsz'_96]">
          Let’s build something useful.
        </h2>
        <p className="mt-[var(--space-md)] max-w-[46ch] font-body text-lead text-ink-2">
          Interested in AI Product Engineering opportunities. Let’s talk about
          the problems your team is solving.
        </p>
        <a
          className="btn btn--secondary mt-[var(--space-lg)]"
          href="mailto:iamjuliand.retype181@aleeas.com"
        >
          Get in touch
        </a>
      </div>
      <div className="md:justify-self-end">
        <nav
          className="flex flex-wrap items-center gap-x-[var(--space-lg)] gap-y-[var(--space-sm)] font-display text-sm font-medium text-ink [font-variation-settings:'opsz'_12]"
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
        <p className="mt-[var(--space-lg)] max-w-[36ch] font-body text-sm text-muted">
          Independent portfolio and technical journal by Julian David, set in
          Bricolage Grotesque and Source Serif 4.
        </p>
      </div>
    </div>
    <div className="border-t border-rule">
      <div
        className={cn(
          frame,
          'flex min-h-14 flex-wrap items-center justify-between gap-[var(--space-md)] py-[var(--space-md)] font-display text-sm font-medium text-muted [font-variation-settings:"opsz"_12]',
        )}
      >
        <div className="flex flex-wrap items-center gap-x-[var(--space-lg)] gap-y-[var(--space-xs)]">
          <span>© {new Date().getFullYear()} Julian David</span>
          <a
            className="whitespace-nowrap text-muted no-underline hover:text-ink"
            href="/dead-projects/"
            rel="nofollow"
          >
            Dead projects
          </a>
        </div>
        <a className="whitespace-nowrap text-ink" href="#">
          Back to top
        </a>
      </div>
    </div>
  </footer>
);

export { Footer };
