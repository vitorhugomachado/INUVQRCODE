import { CtaButton } from './CtaButton';
import { OFFER, SITE } from '../config/site';
import { WhatsAppIcon } from './Icons';
import { trackCtaClick } from '../lib/analytics';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { CountdownTimer } from './CountdownTimer';

/**
 * CTAs persistentes: barra inferior (mobile) + FAB (desktop)
 * Sempre visíveis durante toda a navegação.
 */
export function StickyCtas() {
  return (
    <>
      {/* Barra inferior mobile - sempre visível */}
      <div className="mobile-cta" role="region" aria-label="Oferta 700 MEGA">
        <div className="mobile-cta__info">
          <span className="mobile-cta__plan">{OFFER.plan}</span>
          <span className="mobile-cta__price">
            R$ {OFFER.promoPrice}
            <small>/mês</small>
          </span>
          <span className="mobile-cta__period">nos 3 primeiros meses</span>
        </div>
        <CountdownTimer className="mobile-cta__countdown" aria-live="polite" />
        <CtaButton
          location="sticky_mobile"
          variant="green"
          size="sm"
          className="mobile-cta__button"
          showArrow={false}
          showWhatsApp
        >
          Quero
        </CtaButton>
      </div>

      {/* FAB desktop - sempre visível */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackCtaClick('floating_desktop')}
        className="floating-cta"
        data-cta="floating_desktop"
        title="Falar no WhatsApp"
        aria-label={`Falar com a INUV no WhatsApp — ${SITE.phoneDisplay}`}
      >
        <span className="floating-cta__icon">
          <WhatsAppIcon size={23} />
        </span>
      </a>
    </>
  );
}
