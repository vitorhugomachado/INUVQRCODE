/**
 * Configuração central da campanha.
 * Altere aqui o número, a mensagem e os dados da oferta.
 */
export const SITE = {
  brand: 'INUV Internet',
  plan: '700 MEGA',
  promoPrice: '39,90',
  regularPrice: '99,90',
  promoMonths: 3,

  /**
   * WhatsApp desta campanha em formato internacional:
   * 55 (Brasil) + 44 (DDD) + 92005-1446.
   */
  whatsappNumber: '5544920051446',
  phoneDisplay: '(44) 92005-1446',

  whatsappMessage:
    'Olá! Vi a promoção da INUV de 700 MEGA por R$ 39,90 nos primeiros 3 meses e gostaria de consultar a disponibilidade para meu endereço.',

  siteUrl: 'https://www.inuvinternet.com.br',
} as const;

export const OFFER = {
  plan: SITE.plan,
  promoPrice: SITE.promoPrice,
  regularPrice: SITE.regularPrice,
  months: SITE.promoMonths,
} as const;
