import { ArrowUpRight, WhatsAppIcon } from '../components/Icons';
import { Logo } from '../components/Logo';
import { OFFER, SITE } from '../config/site';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { trackCtaClick } from '../lib/analytics';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-x">
        <div className="site-footer__top">
          <a href="#inicio" className="site-footer__logo" aria-label="INUV Internet — voltar ao início">
            <Logo variant="white" />
          </a>

          <a
            href="#inicio"
            className="site-footer__top-link"
            aria-label="Voltar ao topo da página"
          >
            Voltar ao topo
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="site-footer__body">
          <p className="site-footer__legal">
            Oferta válida para o plano residencial de 700 MEGA, sujeita à viabilidade técnica no
            endereço e às condições comerciais vigentes. Mensalidade de R$ {OFFER.promoPrice} nos{' '}
            {OFFER.months} primeiros meses; a partir do {OFFER.months + 1}º mês, R${' '}
            {OFFER.regularPrice}/mês. Instalação conforme disponibilidade.
          </p>

          <div className="site-footer__contact">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackCtaClick('footer')}
              className="site-footer__wa"
            >
              <WhatsAppIcon size={18} />
              {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__site"
            >
              inuvinternet.com.br
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {CURRENT_YEAR} INUV Internet. Todos os direitos reservados.</p>
          <p className="site-footer__tagline">Sua casa em outra velocidade.</p>
        </div>
      </div>
    </footer>
  );
}
