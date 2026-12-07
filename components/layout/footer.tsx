import Link from 'next/link';
import { Circle, Mail, Phone, MapPin, Linkedin, Twitter, Dribbble } from 'lucide-react';
import { siteConfig, footerLinks } from '@/lib/site';
import { AuditCTA } from '@/components/audit-cta';

const socialIcons = [Linkedin, Twitter, Dribbble];

export function Footer() {
  return (
    <footer className="border-t border-hair bg-base-2">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-[#E0E7FF]">
                <Circle className="h-5 w-5 fill-current" />
              </span>
              <span className="text-[17px] font-extrabold tracking-tight text-primary">
                Optivance<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" /> {siteConfig.email}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" /> {siteConfig.phone}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" /> {siteConfig.location}
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              {siteConfig.socials.map((s, i) => {
                const Icon = socialIcons[i];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-hair text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <FooterCol title="Solutions" links={footerLinks.solutions} />
          <FooterCol title="Resources" links={footerLinks.resources} />
          <FooterCol title="Company" links={footerLinks.company} />
        </div>

        <div className="mt-12 border-t border-hair pt-10">
          <AuditCTA compact />
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-hair pt-8 text-sm text-muted md:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="transition-colors hover:text-primary">Privacy Policy</Link>
            <Link href="/contact" className="transition-colors hover:text-primary">Terms and Conditions</Link>
          </div>
        </div>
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
