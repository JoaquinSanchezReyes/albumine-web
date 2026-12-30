import { Footer } from './sections/Footer';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { HowItWorks } from './sections/HowItWorks';
import { Pilot } from './sections/Pilot';
import { Preview } from './sections/Preview';
import { Vision } from './sections/Vision';

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Preview />
        <Vision />
        <Pilot />
      </main>
      <Footer />
    </>
  );
}
