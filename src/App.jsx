import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import StickyScroll from './components/StickyScroll';
import Installation from './components/Installation';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen overflow-x-hidden flex flex-col font-space">
      <Navbar />
      <Hero />
      <Features />
      <StickyScroll />
      <Installation />
      <Footer />
    </div>
  );
}

export default App;
