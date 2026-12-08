import { useEffect, useState } from 'react';

/**
 * Exibe o CTA fixo somente depois que o CTA do hero saiu da tela
 * e esconde quando o botão da seção final está visível.
 */
export function useStickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById('hero-cta');
    const finalCta = document.querySelector('.final__cta');
    if (!heroCta || !finalCta) return;

    let heroPassed = false;
    let finalCtaVisible = false;

    const update = () => setVisible(heroPassed && !finalCtaVisible);

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        heroPassed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        update();
      },
      { threshold: 0 },
    );

    const finalObserver = new IntersectionObserver(
      ([entry]) => {
        finalCtaVisible = entry.isIntersecting;
        update();
      },
      { threshold: 0.4 },
    );

    heroObserver.observe(heroCta);
    finalObserver.observe(finalCta);

    return () => {
      heroObserver.disconnect();
      finalObserver.disconnect();
    };
  }, []);

  return visible;
}
