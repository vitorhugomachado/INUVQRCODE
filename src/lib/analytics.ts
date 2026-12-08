declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue: unknown[][];
      push: (...args: unknown[]) => void;
      loaded: boolean;
      version: string;
    };
    _fbq?: Window['fbq'];
    __inuvAnalyticsReady?: boolean;
  }
}

export type CtaLocation =
  | 'header'
  | 'hero'
  | 'offer'
  | 'availability'
  | 'final'
  | 'footer'
  | 'sticky_mobile'
  | 'floating_desktop';

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID as string | undefined;

function injectScript(src: string, async = true) {
  const script = document.createElement('script');
  script.src = src;
  script.async = async;
  document.head.appendChild(script);
}

/**
 * Prepara GA4 e Meta Pixel apenas quando os IDs forem configurados
 * no .env. Sem IDs, nenhum script externo é carregado.
 */
export function initAnalytics() {
  if (typeof window === 'undefined' || window.__inuvAnalyticsReady) return;
  window.__inuvAnalyticsReady = true;

  if (GA_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
    injectScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
  }

  if (PIXEL_ID) {
    // Fila no mesmo formato do snippet oficial da Meta: o fbevents.js
    // reconhece window._fbq e processa os eventos enfileirados.
    const fbq = ((...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    }) as NonNullable<Window['fbq']>;

    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    window.fbq = fbq;
    window._fbq = fbq;

    injectScript('https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
  }
}

export function trackCtaClick(location: CtaLocation) {
  const payload = {
    event: 'cta_whatsapp_click',
    cta_location: location,
    plan: '700_mega',
    offer_price: 39.9,
    currency: 'BRL',
  };

  window.dataLayer?.push(payload);
  window.gtag?.('event', 'cta_whatsapp_click', {
    cta_location: location,
    plan: '700_mega',
    value: 39.9,
    currency: 'BRL',
  });
  window.fbq?.('trackCustom', 'WhatsAppClick', {
    cta_location: location,
    plan: '700_mega',
  });
  window.fbq?.('track', 'Contact', {
    content_name: 'LP 700 MEGA',
    content_category: location,
    value: 39.9,
    currency: 'BRL',
  });

  document.dispatchEvent(
    new CustomEvent('inuv:cta-click', { detail: payload }),
  );
}
