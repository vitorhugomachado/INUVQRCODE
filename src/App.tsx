import { Header } from './components/Header';
import { StickyCtas } from './components/StickyCtas';
import { useReveal } from './hooks/useReveal';
import { Availability } from './sections/Availability';
import { Benefits } from './sections/Benefits';
import { FinalCta } from './sections/FinalCta';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Offer } from './sections/Offer';
import { Ticker } from './sections/Ticker';

export default function App() {
  useReveal();

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>

      <Header />

      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Ticker />
        <Benefits />
        <Offer />
        <Availability />
        <FinalCta />
      </main>

      <Footer />
      <StickyCtas />
    </>
  );
}
