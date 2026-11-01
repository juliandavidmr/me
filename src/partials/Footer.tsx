import { cn } from '@/utils/cn';

import { frame } from './Navbar';

const Footer = () => (
  <footer
    className="mt-20 border-t border-line dark:border-line-dark"
    id="contact"
  >
    <div className={cn(frame, 'grid gap-8 py-12 sm:grid-cols-2')}>
      <div>
        <h2 className="m-0 text-3xl font-medium tracking-brand">
          Let’s build something useful.
        </h2>
        <p className="mt-4 max-w-md text-base text-muted dark:text-muted-dark">
          Interested in AI Product Engineering opportunities. Let’s talk about
          the problems your team is solving.
        </p>
        <a
          className="mt-3 inline-block text-base underline decoration-accent"
          href="mailto:iamjuliand.retype181@aleeas.com"
        >
          Get in touch ↗
        </a>
      </div>
      <nav
        className="flex flex-wrap items-start gap-x-6 gap-y-4 sm:justify-end"
        aria-label="Social and feed links"
      >
        <a href="https://github.com/anlijudavid">GitHub</a>
        <a href="https://www.linkedin.com/in/juliandavidmr/">LinkedIn</a>
        <a href="/rss.xml">RSS</a>
      </nav>
    </div>
    <div
      className={cn(
        frame,
        'flex min-h-16 items-center justify-between gap-4 border-t border-line py-4 text-xs text-muted dark:border-line-dark dark:text-muted-dark',
      )}
    >
      <span>© {new Date().getFullYear()} Julian David</span>
      <a href="#">Back to top ↑</a>
    </div>
  </footer>
);

export { Footer };
