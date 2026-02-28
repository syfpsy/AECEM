import ParticleBackground from './components/ParticleBackground';
import Header from './components/Header';
import Hero from './components/Hero';
import VideoGrid from './components/VideoGrid';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <ParticleBackground />
      <Header />
      <main>
        <Hero />
        <VideoGrid />
      </main>
      <Footer />
    </>
  );
}
