import { SITE } from '../config/site';
import { trackCtaClick } from '../lib/analytics';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { Logo } from './Logo';
import { WhatsAppIcon } from './Icons';

const NAV = [
  { href: '#beneficios', label: 'Benefícios' },
  { href: '#oferta', label: 'Oferta' },
  { href: '#disponibilidade', label: 'Disponibilidade' },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container-x site-header__inner">
        <a href="#inicio" className="site-header__logo" aria-label="INUV Internet — voltar ao início">
          <Logo variant="white" className="site-header__logo-img" />
        </a>

        <nav className="site-header__nav" aria-label="Navegação principal">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="site-header__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <span className="site-header__phone">
            Atendimento <strong>{SITE.phoneDisplay}</strong>
          </span>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="header-wa"
            onClick={() => trackCtaClick('header')}
            data-cta="header"
            aria-label="Falar com a INUV no WhatsApp"
          >
            <WhatsAppIcon size={19} />
            <span className="header-wa__text">WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
