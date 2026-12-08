import { SITE } from '../config/site';

export function buildWhatsAppUrl(message: string = SITE.whatsappMessage): string {
  const digits = SITE.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
