import { BrandMark } from '../components/BrandMark';
import { CtaButton } from '../components/CtaButton';
import { SectionLabel } from '../components/SectionLabel';
import { SITE } from '../config/site';

export function FinalCta() {
  return (
    <section className="final" id="contato" aria-labelledby="final-title">
      <div className="final__decor" aria-hidden="true">
        <span className="final__ghost">INUV</span>
        <BrandMark white className="final__mark" size={520} />
        <div className="final__lines">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="container-x final__inner">
        <SectionLabel index="05" tone="light">
          Vamos conectar
        </SectionLabel>

        <h2 className="final__title" id="final-title" data-reveal>
          Sua próxima <span>conexão</span> começa aqui.
        </h2>

        <p className="final__lead" data-reveal>
          Fale com nossa equipe e consulte as condições para contratar 700 MEGA.
        </p>

        <CtaButton location="final" variant="green" size="xl" className="final__cta" data-reveal>
          Falar no WhatsApp
        </CtaButton>

        <p className="final__micro">
          <span className="final__micro-dot" />
          Atendimento comercial · WhatsApp {SITE.phoneDisplay}
        </p>
      </div>

      <div className="container-x final__bottom" aria-hidden="true">
        <span>700 MEGA</span>
        <span>Fibra óptica</span>
        <span>INUV Internet</span>
      </div>
    </section>
  );
}
