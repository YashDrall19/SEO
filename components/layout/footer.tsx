import { Circle } from 'lucide-react';
import { servicePages } from '@/lib/services';
import Link from 'next/link';
import { siteConfig, footerLinks } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-hair bg-base-2">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-[#F8FAFC]">
                <Circle className="h-5 w-5 fill-current" />
              </span>
              <span className="text-[17px] font-extrabold tracking-tight text-primary">
                RankPilot<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
            {siteConfig.email && <a className="mt-4 inline-block text-accent" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
          </div>

          <FooterCol title="Solutions" links={servicePages.map(({ name, slug }) => ({ label: name.replace(/\.$/, ''), href: `/solutions/${slug}` }))} />
          <FooterCol title="Resources" links={footerLinks.resources} />
          <FooterCol title="Company" links={footerLinks.company} />
        </div>

        <p className="mt-10 border-t border-hair pt-8 text-sm text-muted">© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold uppercase tracking-wider text-primary">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label + link.href}>
            <Link
              href={link.href}
              className="text-sm text-muted transition-colors duration-200 hover:text-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
