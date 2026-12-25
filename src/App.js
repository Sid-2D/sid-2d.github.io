import Navbar from "./components/Navbar";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Apps from "./components/Apps";
import Community from "./components/Community";
import Skills from "./components/Skills";
import Awards from "./components/Awards";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="text-gray-300 bg-gray-900 body-font min-h-screen">
      <Navbar />
      <About />
      <Experience />
      <Projects />
      <Apps />
      <Community />
      <Skills />
      <Awards />
      <Footer />
    </main>
  );
}
