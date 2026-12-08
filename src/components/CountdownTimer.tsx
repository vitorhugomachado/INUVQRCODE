import { useEffect, useState } from 'react';

type CountdownTimerProps = {
  className?: string;
};

/**
 * Contador regressivo para 20 dias a partir de agora.
 * Exibe: "Promoção acaba em: 19d 23h 45m 12s"
 */
export function CountdownTimer({ className = '' }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<{ d: number; h: number; m: number; s: number }>({
    d: 20,
    h: 0,
    m: 0,
    s: 0,
  });

  useEffect(() => {
    // Calcula o timestamp de 20 dias a partir de agora
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 20);

    const update = () => {
      const now = new Date().getTime();
      const distance = endDate.getTime() - now;

      if (distance <= 0) {
        setTimeLeft({ d: 0, h: 0, m: 0, s: 0 });
        return;
      }

      const d = Math.floor(distance / (1000 * 60 * 60 * 24));
      const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ d, h, m, s });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`countdown ${className}`} aria-live="polite" aria-label="Tempo restante da promoção">
      <span className="countdown__label">Promoção acaba em:</span>
      <span className="countdown__values">
        <span className="countdown__item">
          <span className="countdown__num">{timeLeft.d.toString().padStart(2, '0')}</span>
          <span className="countdown__unit">d</span>
        </span>
        <span className="countdown__sep">:</span>
        <span className="countdown__item">
          <span className="countdown__num">{timeLeft.h.toString().padStart(2, '0')}</span>
          <span className="countdown__unit">h</span>
        </span>
        <span className="countdown__sep">:</span>
        <span className="countdown__item">
          <span className="countdown__num">{timeLeft.m.toString().padStart(2, '0')}</span>
          <span className="countdown__unit">m</span>
        </span>
        <span className="countdown__sep">:</span>
        <span className="countdown__item">
          <span className="countdown__num">{timeLeft.s.toString().padStart(2, '0')}</span>
          <span className="countdown__unit">s</span>
        </span>
      </span>
    </div>
  );
}