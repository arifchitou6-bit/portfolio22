import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased selection:bg-black selection:text-white">
      <Header />
      <main className="pt-20">
        <Hero />
        <About />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}