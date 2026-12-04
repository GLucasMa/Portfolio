
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ScrollZoomSection from './components/ScrollZoomSection';
import { useLanguage } from './context/LanguageContext';

function App() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Hero />
        <ScrollZoomSection>
          <About />
        </ScrollZoomSection>
        <ScrollZoomSection>
          <Experience />
        </ScrollZoomSection>
        <ScrollZoomSection>
          <Skills />
        </ScrollZoomSection>
        <ScrollZoomSection>
          <Projects />
        </ScrollZoomSection>
        <ScrollZoomSection>
          <Contact />
        </ScrollZoomSection>
      </main>
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} Lucas Gutierrez. {t.footer.rights}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;