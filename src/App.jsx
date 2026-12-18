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

function App() {
  return (
    <div className="App">
      <Navbar />
      <SocialSidebar />
      <main>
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
