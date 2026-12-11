import { cn } from '@/utils/cn';

type NavbarProps = {
  active?: 'writing' | 'projects' | 'games' | 'about';
};

const frame = 'container';

const NavbarItems = [
  { label: 'Projects', href: '/projects/', active: 'projects' },
  { label: 'Writing', href: '/posts/', active: 'writing' },
  { label: 'About', href: '/about/', active: 'about' },
  { label: 'Contact', href: '/#contact', active: 'contact' },
];

const Navbar = ({ active }: NavbarProps) => (
  <header className="border-b-[length:var(--rule-heavy)] border-ink bg-paper">
    <div
      className={cn(
        frame,
        'flex min-h-18 items-center justify-between gap-4 py-3',
      )}
    >
      <a
        className="flex shrink-0 items-center gap-2.5 font-display text-lg font-extrabold tracking-display whitespace-nowrap text-ink no-underline [font-variation-settings:'wdth'_75,'opsz'_96]"
        href="/"
        aria-label="Julian David home"
      >
        <img
          className="size-7 shrink-0"
          src="/icon-light.svg"
          alt=""
          width="28"
          height="28"
        />
        <span>Julian David</span>
      </a>
      <nav
        className="flex items-center gap-5 sm:gap-7"
        aria-label="Primary navigation"
      >
        {NavbarItems.map((item) => {
          const isCurrent = active === item.active;
          const isContact = item.active === 'contact';
          return (
            <a
              key={item.active}
              aria-current={isCurrent ? 'page' : undefined}
              className={cn(
                "py-1.5 font-display text-sm font-medium whitespace-nowrap text-ink transition-colors [font-variation-settings:'opsz'_12]",
                isContact
                  ? 'border border-rule-2 px-3.5 py-2 no-underline hover:border-ink hover:bg-paper-2'
                  : 'underline decoration-transparent underline-offset-[0.3em] hover:decoration-accent',
                isCurrent && 'decoration-accent decoration-2',
              )}
              href={item.href}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </div>
  </header>
);

export { frame, Navbar };
