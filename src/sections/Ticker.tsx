import { OctagonGlyph } from '../components/Icons';

const ITEMS = [
  '700 MEGA',
  'Fibra óptica',
  'INUV Internet',
  'Conexão residencial',
  'Atendimento humano',
];

export function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[0, 1, 2, 3].map((group) => (
          <div className="ticker__group" key={group}>
            {ITEMS.map((item) => (
              <span className="ticker__item" key={`${group}-${item}`}>
                <OctagonGlyph size={11} />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
