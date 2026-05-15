import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NowSnapshot from './components/NowSnapshot';
import SelectedWork from './components/SelectedWork';
import Footer from './components/Footer';

const App = () => (
  <div className="bg-[#f5f1ea] text-[#1A1A1A] font-sans selection:bg-blue-100 min-h-screen">
    <Navbar />
    <Hero />
    <NowSnapshot />
    <SelectedWork />
    <Footer />
  </div>
);

export default App;
