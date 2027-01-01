import { Albums } from './sections/Albums';
import { Footer } from './sections/Footer';
import { Friends } from './sections/Friends';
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
        <Albums />
        <Friends />
        <Vision />
        <Pilot />
      </main>
      <Footer />
    </>
  );
}
