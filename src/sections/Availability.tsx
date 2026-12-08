import { CtaButton } from '../components/CtaButton';
import { CheckIcon, PinIcon } from '../components/Icons';
import { SectionLabel } from '../components/SectionLabel';
import { SITE } from '../config/site';

const TRUST = ['Sem formulário', 'Sem cadastro na página', 'Atendimento direto'];

function MapArt() {
  return (
    <div className="map" aria-hidden="true">
      <svg className="map__art" viewBox="0 0 640 520" fill="none" preserveAspectRatio="xMidYMid slice">
        <g stroke="currentColor" strokeWidth="1" opacity=".16">
          <path d="M-20 96h700M-20 208h700M-20 320h700M-20 432h700" />
          <path d="M88-20v560M224-20v560M360-20v560M496-20v560M632-20v560" />
        </g>
        <g fill="currentColor" opacity=".12">
          <rect x="112" y="120" width="88" height="64" rx="10" />
          <rect x="248" y="120" width="88" height="64" rx="10" />
          <rect x="384" y="120" width="88" height="64" rx="10" />
          <rect x="520" y="120" width="88" height="64" rx="10" />
          <rect x="112" y="232" width="88" height="64" rx="10" />
          <rect x="384" y="232" width="88" height="64" rx="10" />
          <rect x="520" y="232" width="88" height="64" rx="10" />
          <rect x="248" y="344" width="88" height="64" rx="10" />
          <rect x="384" y="344" width="88" height="64" rx="10" />
          <rect x="112" y="344" width="88" height="64" rx="10" />
        </g>
        <path
          d="M34 470C150 420 170 300 292 282c110-16 128-108 236-118 42-4 70 10 96 32"
          stroke="var(--color-lime)"
          strokeWidth="2"
          strokeDasharray="7 10"
          opacity=".85"
        />
        <g stroke="var(--color-turq)" strokeWidth="1.4" opacity=".6">
          <circle cx="292" cy="282" r="64" strokeDasharray="3 9" />
          <circle cx="292" cy="282" r="112" strokeDasharray="3 9" opacity=".5" />
          <circle cx="292" cy="282" r="160" strokeDasharray="3 9" opacity=".3" />
        </g>
        <g fill="var(--color-turq)">
          <circle cx="86" cy="208" r="4" />
          <circle cx="528" cy="164" r="4" />
          <circle cx="456" cy="384" r="4" />
          <circle cx="182" cy="402" r="4" />
        </g>
      </svg>

      <div className="map__pin">
        <span className="map__pulse" />
        <span className="map__pin-core">
          <PinIcon size={26} />
        </span>
      </div>

      <div className="map__chip map__chip--address">
        <span className="map__chip-dot" />
        Seu endereço
      </div>

      <div className="map__chip map__chip--whats">
        <span className="map__chip-label">Consulta pelo WhatsApp</span>
        <span className="map__chip-sub">Fale com a equipe INUV</span>
      </div>

      <span className="map__coord">FIBRA ÓPTICA · INUV</span>
    </div>
  );
}

export function Availability() {
  return (
    <section className="availability" id="disponibilidade" aria-labelledby="availability-title">
      <div className="container-x availability__grid">
        <div className="availability__copy" data-reveal>
          <SectionLabel index="04">Disponibilidade</SectionLabel>
          <h2 className="section-title" id="availability-title">
            A INUV já chegou ao seu endereço?
          </h2>
          <p className="section-lead">
            Consulte nossa equipe e descubra se já podemos conectar sua casa.
          </p>

          <CtaButton location="availability" variant="blue" size="lg">
            Consultar disponibilidade
          </CtaButton>

          <p className="availability__phone">
            WhatsApp oficial <strong>{SITE.phoneDisplay}</strong>
          </p>

          <ul className="trust">
            {TRUST.map((item) => (
              <li key={item}>
                <span className="trust__icon">
                  <CheckIcon size={13} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="availability__visual" data-reveal>
          <MapArt />
          <p className="availability__caption">
            <span className="availability__caption-dot" />
            Consulta de disponibilidade pelo WhatsApp oficial.
          </p>
        </div>
      </div>
    </section>
  );
}
