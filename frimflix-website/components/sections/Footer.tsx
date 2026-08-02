import { Container } from '../ui/Container';
import { footer, contact } from '@/lib/content';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line pt-16">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <span className="font-display text-xl font-bold tracking-tightest text-ink">
              FRIMFLIX
            </span>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
              Brand&rsquo;s Morning
            </p>
            <div className="mt-5 space-y-1.5">
              <a
                href={contact.emailHref}
                className="block text-sm text-ink-soft transition-colors hover:text-ink"
              >
                {contact.email}
              </a>
              <a
                href={contact.callHref}
                className="block text-sm text-ink-soft transition-colors hover:text-ink"
              >
                {contact.callDisplay}
              </a>
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-ink-soft transition-colors hover:text-ink"
              >
                WhatsApp: {contact.whatsappDisplay}
              </a>
            </div>
          </div>

          {footer.columns.map((column) => (
            <div key={column.title}>
              <p className="text-sm font-semibold text-ink">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-ink-soft transition-colors hover:text-ink">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line py-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            &copy; {year} FRIMFLIX Brand&rsquo;s Morning. All rights reserved.
          </p>
          <div className="flex gap-6">
            {footer.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-xs font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
