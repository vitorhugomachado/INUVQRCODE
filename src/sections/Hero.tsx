import { BrandMark } from '../components/BrandMark';
import { CtaButton } from '../components/CtaButton';
import { ArrowDown, SignalIcon, WhatsAppIcon } from '../components/Icons';
import { SectionLabel } from '../components/SectionLabel';
import { OFFER, SITE } from '../config/site';

function PriceCard() {
  return (
    <article
      className="price-card"
      aria-label={`Plano residencial ${OFFER.plan}: R$ ${OFFER.promoPrice} por mês nos primeiros ${OFFER.months} meses. Depois, R$ ${OFFER.regularPrice} por mês. Consulte instalação e disponibilidade.`}
    >
      <div className="price-card__top">
        <span className="price-card__plan">Plano residencial</span>
        <span className="price-card__tag">
          <SignalIcon size={14} />
          Fibra INUV
        </span>
      </div>

      <div className="price-card__main">
        <div className="price-card__speed">
          <span className="price-card__number">700</span>
          <span className="price-card__mega">MEGA</span>
        </div>

        <div className="price-card__price">
          <span className="price-card__currency">R$</span>
          <span className="price-card__amount">{OFFER.promoPrice}</span>
          <span className="price-card__month">/mês</span>
        </div>

        <p className="price-card__period">
          <span className="price-card__period-mark">{OFFER.months}</span>
          primeiros meses
        </p>
      </div>

      <div className="price-card__after">
        <p>
          Depois, <strong>R$ {OFFER.regularPrice}/mês.</strong>
        </p>
        <p className="price-card__note">Instalação e disponibilidade conforme condições vigentes.</p>
      </div>

      <div className="price-card__stamp" aria-hidden="true">
        <span>{OFFER.months}</span>
        <span>MESES</span>
      </div>
    </article>
  );
}

function HeroDecor() {
  return (
    <div className="hero__decor" aria-hidden="true">
      <div className="hero__ring" />
      <div className="hero__grid-dots" />
      <BrandMark white className="hero__mark" size={420} />
      <svg
        className="hero__lines"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" opacity=".34">
          <path d="M-80 690 510 160M120 940 690 390M620 940 1170 420M900 940 1500 380M-80 360 500 820M880 10 1490 560" />
        </g>
        <g stroke="currentColor" opacity=".24">
          <circle cx="510" cy="160" r="7" />
          <circle cx="1170" cy="420" r="7" />
          <circle cx="690" cy="390" r="4" />
          <circle cx="1500" cy="380" r="4" />
        </g>
      </svg>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <HeroDecor />

      <div className="container-x hero__inner">
        <div className="hero__grid">
          <div className="hero__intro">
            <SectionLabel index="01" tone="light">
              Fibra óptica residencial
            </SectionLabel>

            <h1 className="hero__title" id="hero-title">
              Sua casa em <span className="hero__accent">outra</span> velocidade.
            </h1>

            <p className="hero__lead">
              Internet fibra óptica de <strong>700 MEGA</strong> para navegar, assistir, jogar e
              conectar a casa toda.
            </p>
          </div>

          <div className="hero__visual">
            <PriceCard />
          </div>

          <div className="hero__action" id="hero-cta">
            <CtaButton location="hero" variant="green" size="lg">
              Quero minha internet
            </CtaButton>
            <p className="hero__micro">
              <WhatsAppIcon size={15} />
              Atendimento humano, sem formulário.
            </p>
          </div>
        </div>
      </div>

      <div className="container-x hero__rail">
        <span className="hero__rail-item">
          <span className="hero__dot" />
          {SITE.brand}
        </span>
        <span className="hero__rail-center">
          Role para ver a oferta
          <ArrowDown size={15} />
        </span>
        <span className="hero__rail-item hero__rail-index">01 / 05</span>
      </div>
    </section>
  );
}
