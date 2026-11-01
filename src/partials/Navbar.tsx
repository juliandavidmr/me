import { cn } from '@/utils/cn';

type NavbarProps = {
  active?: 'writing' | 'projects' | 'games' | 'about';
};

const frame = 'mx-auto w-full max-w-page px-4.5 sm:px-10 tablet:px-15';

const NavbarItems = [
  { label: 'Projects', href: '/projects/', active: 'projects' },
  { label: 'Writing', href: '/posts/', active: 'writing' },
  { label: 'About', href: '/about/', active: 'about' },
  { label: 'Contact', href: '/#contact', active: 'contact' },
];

const label = `{ Julian }`;

const Navbar = ({ active }: NavbarProps) => (
  <header
    className={cn(
      frame,
      'flex h-24 items-center justify-between max-sm:h-auto max-sm:min-h-20 max-sm:flex-wrap max-sm:gap-3 max-sm:py-4',
    )}
  >
    <a
      className="flex items-center gap-2 text-base font-medium tracking-brand no-underline"
      href="/"
      aria-label="Julian David home"
    >
      <picture>
        <source media="(prefers-color-scheme: dark)" srcSet="/icon-dark.svg" />
        <img
          className="size-8"
          src="/icon-light.svg"
          alt=""
          width="32"
          height="32"
        />
      </picture>
      <span className="font-bold">{label}</span>
    </a>
    <nav
      className="flex items-center gap-8 max-tablet:gap-6 max-sm:gap-3"
      aria-label="Primary navigation"
    >
      {NavbarItems.map((item) => (
        <a
          key={item.active}
          className={cn(
            'relative py-2 text-2xs font-semibold uppercase tracking-nav after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-accent after:transition-transform hover:after:scale-x-45 max-sm:text-4xs max-sm:tracking-wide-label',
            active === item.active && 'after:scale-x-45',
          )}
          href={item.href}
        >
          {item.label}
        </a>
      ))}
    </nav>
  </header>
);

export { frame, Navbar };
