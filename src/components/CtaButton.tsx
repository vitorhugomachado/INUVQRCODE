import type { ReactNode } from 'react';
import { SITE } from '../config/site';
import { trackCtaClick, type CtaLocation } from '../lib/analytics';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { ArrowUpRight, WhatsAppIcon } from './Icons';

type CtaButtonProps = {
  children: ReactNode;
  location: CtaLocation;
  variant?: 'lime' | 'blue' | 'white' | 'outline' | 'green';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  message?: string;
  className?: string;
  showArrow?: boolean;
  showWhatsApp?: boolean;
  'data-reveal'?: boolean;
};

export function CtaButton({
  children,
  location,
  variant = 'lime',
  size = 'lg',
  message,
  className = '',
  showArrow = true,
  showWhatsApp = true,
  'data-reveal': dataReveal,
}: CtaButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(message ?? SITE.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCtaClick(location)}
      className={`cta cta--${variant} cta--${size} ${className}`}
      data-cta={location}
      data-reveal={dataReveal || undefined}
    >
      {showWhatsApp && (
        <span className="cta__wa" aria-hidden="true">
          <WhatsAppIcon size={20} />
        </span>
      )}
      <span className="cta__label">
        {children}
        <span className="sr-only"> — abre o WhatsApp em uma nova aba</span>
      </span>
      {showArrow && (
        <span className="cta__arrow" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      )}
    </a>
  );
}
