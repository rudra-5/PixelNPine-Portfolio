import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Team from './components/Team';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import useScrollReveal from './hooks/useScrollReveal';
import './App.css';

function App() {
  useScrollReveal();

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Team />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
