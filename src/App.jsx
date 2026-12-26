import Navbar from './component/Navbar';
import SocialSidebar from './component/SocialSidebar';
import Home from './component/Home';
import About from './component/About';
import Work from './component/Work';
import Contact from './component/Contact';
import Skills from './component/Skills';
import Experience from './component/Experience';
import Footer from './component/Footer';
import AiAssistant from './component/AiAssistant';
import ThreeBackground from './component/ThreeBackground';

function App() {
  return (
    <div className="App relative">
      <ThreeBackground />
      <Navbar />
      <SocialSidebar />
      <main className="relative z-10">
        <Home />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Contact />
      </main>
      <Footer />
      <AiAssistant />
    </div>
  );
}

export default App;
