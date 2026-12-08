import { ArrowUpRight, DevicesIcon, GamepadIcon, PlayIcon, SpeedIcon } from '../components/Icons';
import { SectionLabel } from '../components/SectionLabel';

const BENEFITS = [
  {
    icon: SpeedIcon,
    title: 'Navegação mais rápida',
    text: 'Mais velocidade para abrir, buscar e resolver o que você precisa.',
  },
  {
    icon: PlayIcon,
    title: 'Filmes e séries em alta qualidade',
    text: 'Assista ao que gosta com mais fluidez na sua tela.',
  },
  {
    icon: GamepadIcon,
    title: 'Jogos online',
    text: 'Conexão fibra para acompanhar suas partidas e sessões online.',
  },
  {
    icon: DevicesIcon,
    title: 'Vários dispositivos conectados',
    text: 'Celular, TV, computador e a casa toda na mesma conexão.',
  },
];

export function Benefits() {
  return (
    <section className="benefits" id="beneficios" aria-labelledby="benefits-title">
      <span className="benefits__watermark" aria-hidden="true">
        700
      </span>

      <div className="container-x benefits__grid">
        <div className="benefits__intro">
          <SectionLabel index="02">Benefícios</SectionLabel>
          <h2 className="section-title" id="benefits-title" data-reveal>
            Mais velocidade para <span className="highlight">tudo</span> acontecer.
          </h2>
          <p className="section-lead" data-reveal>
            Uma conexão para os momentos da sua casa: do lazer ao dia a dia, com a fibra óptica da
            INUV.
          </p>
          <div className="benefits__seal" aria-hidden="true" data-reveal>
            <span>FIBRA</span>
            <strong>100%</strong>
            <span>ÓPTICA</span>
          </div>
        </div>

        <ol className="benefits__list">
          {BENEFITS.map((item, index) => {
            const Icon = item.icon;
            return (
              <li className="benefit" key={item.title} data-reveal>
                <span className="benefit__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="benefit__icon">
                  <Icon size={26} />
                </span>
                <div className="benefit__body">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <span className="benefit__arrow" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="container-x benefits__foot">
        <p>Consulte as condições técnicas e a disponibilidade para o seu endereço.</p>
      </div>
    </section>
  );
}
