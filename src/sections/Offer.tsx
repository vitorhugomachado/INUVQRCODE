import { BrandMark } from '../components/BrandMark';
import { CtaButton } from '../components/CtaButton';
import { SectionLabel } from '../components/SectionLabel';
import { OFFER } from '../config/site';

export function Offer() {
  return (
    <section className="offer" id="oferta" aria-labelledby="offer-title">
      <div className="offer__decor" aria-hidden="true">
        <div className="offer__circle offer__circle--one" />
        <div className="offer__circle offer__circle--two" />
        <BrandMark white className="offer__mark" size={360} />
        <div className="offer__squares">
          {Array.from({ length: 9 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>
      </div>

      <div className="container-x offer__container">
        <div className="offer__head">
          <SectionLabel index="03">A oferta</SectionLabel>
          <p className="offer__head-note">Plano residencial · Fibra óptica</p>
        </div>

        <div className="offer__grid">
          <div className="offer__statement" data-reveal>
            <div className="offer__speed" aria-hidden="true">
              <span className="offer__number">700</span>
              <span className="offer__mega">MEGA</span>
            </div>
            <h2 className="offer__tagline" id="offer-title">
              <span className="sr-only">700 MEGA </span>
              de velocidade para a sua casa.
            </h2>
            <p className="offer__support">
              A mesma conexão, com uma condição especial para começar.
            </p>

            <div className="offer__seal" aria-hidden="true">
              <span>OFERTA</span>
              <strong>{OFFER.months}</strong>
              <span>MESES</span>
            </div>
          </div>

          <div className="offer__panel" data-reveal>
            <div className="offer__panel-top">
              <span className="offer__panel-plan">Plano 700 MEGA</span>
              <span className="offer__flag">Condição especial</span>
            </div>

            <p className="offer__from">por apenas</p>

            <div className="offer__price">
              <span className="offer__currency">R$</span>
              <strong>{OFFER.promoPrice}</strong>
              <span className="offer__month">/mês</span>
            </div>

            <p className="offer__period">
              nos primeiros <strong>{OFFER.months} meses</strong>
            </p>

            <div className="offer__after">
              <span>Depois,</span>
              <strong>R$ {OFFER.regularPrice}/mês.</strong>
            </div>

            <dl className="offer__breakdown">
              <div>
                <dt>1º ao {OFFER.months}º mês</dt>
                <dd>R$ {OFFER.promoPrice}/mês</dd>
              </div>
              <div>
                <dt>A partir do {OFFER.months + 1}º mês</dt>
                <dd>R$ {OFFER.regularPrice}/mês</dd>
              </div>
              <div>
                <dt>Instalação</dt>
                <dd>Conforme viabilidade e condições vigentes</dd>
              </div>
            </dl>

            <CtaButton location="offer" variant="green" size="lg" className="offer__cta">
              Quero aproveitar a oferta
            </CtaButton>

            <p className="offer__fine">
              Oferta sujeita à disponibilidade técnica no endereço e às condições comerciais
              vigentes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
